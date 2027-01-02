import assert from 'node:assert/strict';
import {writeFile, mkdir, readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {resolve, extname, sep} from 'node:path';
import {openNativeBrowser} from './browser-capture-common.mjs';
// Serve exactly the committed static app when no deployment URL is provided.
const root=process.cwd();
const workerSource=await readFile(resolve(root,'sw.js'),'utf8');
const expectedShellCache=workerSource.match(/^const CACHE_NAME = "(launcher-shell-v\d+)";$/m)?.[1];
assert.ok(expectedShellCache,'The committed service worker declares one versioned shell cache');
const server=process.env.LAUNCHER_TEST_URL ? null : createServer(async(req,res)=>{
 try {
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const file=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(root+sep)){res.writeHead(403).end();return;}
  const data=await readFile(file);
  const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.webmanifest':'application/manifest+json'};
  res.writeHead(200,{'content-type':types[extname(file)]||'application/octet-stream'}).end(data);
 } catch {res.writeHead(404).end();}
});
if(server)await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {browser=await openNativeBrowser(process.env.LAUNCHER_TEST_URL || 'http://127.0.0.1:'+server.address().port+'/',{width:1440,height:900});}
catch(error){server?.close();throw error;}
const fightingEntries = [
  ['xeno-trials', 'aliens-tantalus-frontier'],
  ['echos-de-la-greve', 'death-stranding-2d'],
  ['dossier-curien', 'the-house-of-the-dead-25d'],
  ['the-pit', 'yautja-la-longue-chasse'],
  ['armax-relay-clash', 'mass-effect-relay-chronicles']
];
const illustrationManifest=JSON.parse(await readFile(resolve(root,'assets/illustration-manifest.json'),'utf8'));
const approvedIllustrations=Object.fromEntries(illustrationManifest.illustrations.filter(x=>x.reviewStatus==='accepted').map(x=>[x.id,x.asset]));
const results=[];
async function verify(expression,label){assert.equal(await browser.evaluate(expression),true,label);results.push(label);}
async function navigateToFiche(id) {
  const url = new URL(await browser.evaluate('location.href'));
  url.search = '';
  url.hash = '';
  url.searchParams.set('fiche', id);
  await browser.call('Page.navigate', {url: url.href});
  await waitForFiche(id);
}

async function waitForFiche(id) {
  const expected = JSON.stringify(id);
  await browser.waitFor(`typeof selectedId !== 'undefined' && selectedId === ${expected}
    && details.querySelector('h2')?.textContent === apps.find(app => app.id === ${expected})?.name
    && new URL(location.href).searchParams.get('fiche') === ${expected}`, 20000);
}

async function followRelatedFiche(id) {
  const link = `[...details.querySelectorAll('a[href]')].find(anchor => {
    const url = new URL(anchor.href);
    return url.origin === location.origin && url.searchParams.get('fiche') === ${JSON.stringify(id)}
      && anchor.getClientRects().length && anchor.textContent.trim();
  })`;
  await verify(`Boolean(${link})`, `Visible related catalogue link to ${id}`);
  await browser.evaluate(`(${link}).click()`);
  await waitForFiche(id);
}

async function selectMedia(id,label){
 return browser.evaluate(`(()=>{selectApp(${JSON.stringify(id)});const a=apps.find(a=>a.id===${JSON.stringify(id)});const index=mediaTargets(a).findIndex(t=>t.label===${JSON.stringify(label)});if(index<0)throw Error('Missing media '+${JSON.stringify(label)});document.querySelector('.media-dot[data-detail-media="'+index+'"]').click();return index;})()`);
}
try {
 await browser.waitFor("typeof apps !== 'undefined' && illustrationsLoaded && nativeCoversLoaded && apps.find(a=>a.id==='resident-evil-bow-protocol')?.captureType==='real-module-ui'");
 await verify(`apps.every(a=>a.illustration===(${JSON.stringify(approvedIllustrations)}[a.id] ? new URL(${JSON.stringify(approvedIllustrations)}[a.id],document.baseURI).href : ''))`,'Only reviewed illustrations become official covers');
 await browser.waitFor(`(async()=>Boolean(navigator.serviceWorker.controller) && (await caches.keys()).includes(${JSON.stringify(expectedShellCache)}))()`,30000);
 await verify(`(async()=>{const c=await caches.open(${JSON.stringify(expectedShellCache)});return !!(await c.match('/assets/app-gallery.json')) && !!(await c.match('/assets/recent-games.js'));})()`,'Updated PWA shell caches current catalogue and gallery');
 await verify("apps.length === starterApps.length && apps.length >= 158",'Complete catalogue renders');
 await verify("apps.filter(a=>a.category==='Jeux').length===apps.length-7",'Game count matches catalogue');
 const gamesToggle = 'document.getElementById("gamesDrawer")';
 const appsToggle = 'document.getElementById("appsDrawer")';
 const displayed = 'Array.from(grid.querySelectorAll(".app-card"), card => apps.find(app => app.id === card.dataset.id))';
 await verify(`!drawerButtons.hidden && ${gamesToggle}.getAttribute('aria-expanded') === 'true'
   && Number(${gamesToggle}.querySelector('.drawer-count').textContent) === apps.length-7
   && ${displayed}.length === PAGE_SIZE && ${displayed}.every(a => a.category === 'Jeux')`, 'All opens a games-only drawer with the complete game count');
 await browser.evaluate('pageControls[0].querySelector("[data-page-next]").click()');
 await verify(`cataloguePage === 2 && ${displayed}.every(a => a.category === 'Jeux')`, 'Paging stays within the open drawer');
 await browser.evaluate(`${appsToggle}.click()`);
 await verify(`cataloguePage === 1 && ${appsToggle}.getAttribute('aria-expanded') === 'true'
   && ${displayed}.length === 7 && ${displayed}.every(a => a.category !== 'Jeux')
   && new URL(location.href).searchParams.get("tiroir")==="applications"
   && Array.from(pageControls).every(nav => nav.hidden)`, 'Applications has its own count, pages and shareable address');
 await browser.call('Page.reload',{ignoreCache:true});
 await browser.waitFor("typeof apps!=='undefined' && nativeCoversLoaded && illustrationsLoaded && activeDrawer==='Applications'");
 await browser.evaluate(`${appsToggle}.click();renderGrid()`);
 await verify(`drawerPanel.hidden && ${appsToggle}.getAttribute("aria-expanded")==="false"`, 'A drawer stays folded during media refresh');
 await browser.evaluate("searchInput.value='Xeno Trials'; searchInput.dispatchEvent(new Event('input'))");
 await verify(`!drawerPanel.hidden && ${appsToggle}.disabled && ${gamesToggle}.getAttribute("aria-expanded")==="true"
   && ${displayed}.some(a=>a.id==='xeno-trials')`, 'A search opens the matching game drawer');
 await browser.evaluate("searchInput.value='Budgetia'; searchInput.dispatchEvent(new Event('input'))");
 await verify(`!drawerPanel.hidden && ${gamesToggle}.disabled && ${displayed}.length===1 && selectedId==='budgetia'`, 'Search also finds an application from the games drawer');
 await browser.evaluate("searchInput.value='zz-aucune-fiche-zz'; searchInput.dispatchEvent(new Event('input'))");
 await verify(`!drawerPanel.hidden && ${gamesToggle}.disabled && ${appsToggle}.disabled && !!grid.querySelector('.empty')`, 'Empty searches leave a visible result message');
 await browser.evaluate("document.getElementById('clearFilters').click(); selectApp('xion-operator-node')");
 await verify("activeDrawer==='Jeux' && !drawerPanel.hidden && grid.querySelector('.app-card.active')?.dataset.id==='xion-operator-node'",'A direct selection reveals a reclassified game on its page');
 await browser.evaluate("selectApp('souvenirs-retrouves')");
 await verify("activeDrawer==='Applications' && details.querySelector('a.primary-button')?.textContent==='Ouvrir'",'The interactive museum opens as an application');
 await browser.evaluate("document.querySelector('[data-category=Jeux]').click()");
 await verify("drawerButtons.hidden && !drawerPanel.hidden && activeCategory==='Jeux'",'The focused collection retains its existing navigation');
 await browser.evaluate("document.querySelector('[data-category=Tous]').click()");
 const archives = JSON.parse(await readFile(resolve(root, 'assets/app-gallery-admin.json'), 'utf8'));
 const archivedFiles = [...archives.retired.map(item => item.asset), ...Object.values(archives.previousPresentations),
   ...Object.values(archives.previousPreviews), ...Object.values(archives.previousScreenshots).flat()];
 await verify(`(() => {
   const archived = new Set(${JSON.stringify(archivedFiles)}.map(path => new URL(path,document.baseURI).href));
   return apps.every(a => mediaTargets(a).every(t => !archived.has(t.url)));
 })()`, "No archived image appears in any public gallery");
 await verify("apps.filter(a=>a.category==='Jeux'&&a.link).every(a=>mediaTargets(a).length>1 || (a.mediaPendingReview && conceptTitle(a)))", "Each available game has a gallery or an explicit placeholder pending the first captures");
 await verify("[...document.querySelectorAll('.availability-button')].every(el=>el.scrollWidth<=el.clientWidth)", "Availability counts stay inside their controls");
 await verify("!document.getElementById('devArchives').getClientRects().length", "Archive navigation is hidden outside edit mode");
 for (const id of ['the-interview', 'tempo-bounty-hunter', 'abyssarium-invocation', 'rails-girls-vs-zombie']) {
   await browser.evaluate(`selectApp(${JSON.stringify(id)})`);
   await verify("apps.find(a=>a.id===selectedId).releaseState==='published' || (details.querySelector('button.primary-button')?.disabled && !details.querySelector('a.primary-button'))", "Upcoming games have no unverified play link: " + id);
 }
 for (const id of ['survival-from-the-dead','dead-world','sector-zero','vrmania','space-baby-in-disguise','iron-crew','xeno-tracker','tempo-bounty-hunter','rails-girls-vs-zombie']) {
  await browser.evaluate(`selectApp(${JSON.stringify(id)})`);
  await verify(`(()=>{const a=apps.find(a=>a.id===${JSON.stringify(id)});const link=details.querySelector('a.primary-button');
   return link?.textContent==='Jouer' && link.href===new URL(a.link).href && mediaTargets(a)[0]?.url===nativeCovers.get(a.id)?.url
    && details.querySelector('a[href="/bible.html#${id}"]')!==null;})()`,'New game opens with its native cover and bible entry: '+id);
 }
 await browser.evaluate("selectApp('kaiju-rupture')");
 await browser.waitFor("[...grid.querySelectorAll('.app-image img')].slice(0,3).every(img=>img.complete&&img.naturalWidth)");
 await verify("[...grid.querySelectorAll('.app-image img')].every(img=>!/\\/assets\\/(presentations|illustrations)\\//.test(img.src))",'Grid cards never load full-size artwork');
 await verify(`(async()=>{const img=grid.querySelector('.app-image img');const full=img.dataset.full;img.src='/assets/thumbs/absente.webp';
  for(let i=0;i<50&&img.src!==full;i++)await new Promise(r=>setTimeout(r,50));return img.src===full;})()`,'A missing thumbnail falls back to the original image');
 await verify(`(async()=>{const html=await(await fetch('/bible.html')).text();const doc=new DOMParser().parseFromString(html,'text/html');
  return apps.filter(a=>a.category==='Jeux').every(a=>doc.getElementById(a.id)?.querySelectorAll('li').length===3);})()`,'The bible describes every catalogue game');
 await browser.evaluate("selectApp('malaise-party')");
 await verify("details.querySelector('a.primary-button')?.href==='https://malaise-party.vercel.app/' && details.querySelector('a.primary-button').textContent==='Jouer'", "Malaise Party opens without the obsolete SSO link");
 const linkedIds=['diva-pulse','derniere-ligne-zero-repli','fallout-marseille-mistral','parallaxe-protocole-9','massilia-cyberpunk','ragtime-rumble','imperium-march','angel-of-the-dead'];
 for(const id of linkedIds){
  await browser.evaluate(`selectApp(${JSON.stringify(id)})`);
  await verify(`(()=>{const a=apps.find(a=>a.id===${JSON.stringify(id)});const link=document.querySelector('#details a.primary-button');return a && !a.accessPolicy && link?.textContent==='Jouer' && link.href===${JSON.stringify('https://'+id+'.vercel.app/')} && link.target==='_blank';})()`,'Verified web launch for '+id);
 }
 await browser.evaluate("selectApp('parallaxe-protocole-9')");
 await verify("(()=>{const links=[...document.querySelectorAll('#details a[data-launch-app=\"parallaxe-protocole-9\"]')];const address=links.find(a=>a.textContent.trim()==='https://parallaxe-protocole-9.vercel.app/');return !!address && address.href==='https://parallaxe-protocole-9.vercel.app/' && address.target==='_blank' && address.relList.contains('noopener') && address.relList.contains('noreferrer') && document.getElementById('details').textContent.includes('Adresse Vercel');})()",'Parallaxe details show the explicit safe production address as well as Play');
 for(const id of ['imperium-march','angel-of-the-dead']){
  await browser.evaluate(`selectApp(${JSON.stringify(id)})`);
  await verify(`(()=>{const a=apps.find(a=>a.id===${JSON.stringify(id)});const cover=nativeCovers.get(a.id);return cover && mediaTargets(a)[0].url===cover.url && document.querySelector('.detail-media-label').textContent===cover.label;})()`,'Reviewed source cover appears on a game with a pending gallery: '+id);
 }
 for (const [id, web, archive] of [
  ['aliens-survivor','https://aliens-survivor-nine.vercel.app/','https://github.com/darknigthmare/Aliens-Survivor/archive/refs/heads/main.zip'],
  ['the-tower-descent','https://the-tower-descent.vercel.app/','https://github.com/darknigthmare/The-Descents/releases/download/nacre-6/The-Tower-Descent-Nacre-6-Windows-x64.zip']
 ]) {
  await browser.evaluate(`selectApp(${JSON.stringify(id)})`);
  await verify(`document.querySelector('#details a.primary-button')?.href === ${JSON.stringify(web)} && Array.from(document.querySelectorAll('#details .details-actions a')).some(a=>a.href === ${JSON.stringify(archive)})`, 'Playable web edition with its download alternative: '+id);
 }
 for (const [id, web] of [
  ['gear-of-wars-combats', 'https://gear-of-wars-combats.vercel.app/'],
  ['halo-combats', 'https://halo-combats.vercel.app/prototype/halo_combats_lab_v8.html'],
  ['death-stranding-2d', 'https://death-stranding-2d.vercel.app/'],
  ['echos-de-la-greve', 'https://death-stranding-2d.vercel.app/modes/echos-de-la-greve/'],
  ['xeno-trials', 'https://aliens-tantalus-frontier.vercel.app/xeno-trials']
 ]) {
  await browser.evaluate(`selectApp(${JSON.stringify(id)})`);
  await verify(`(() => {
    const play = details.querySelector('a.primary-button');
    const backup = details.querySelector('.download-alternative');
    if (!play || !backup || !play.textContent.includes('Jouer')) return false;
    const app = apps.find(a => a.id === selectedId);
    return play.href === ${JSON.stringify(web)} && matchesAvailability(app, "Jouable en ligne")
      && matchesAvailability(app, "À télécharger") && statusLabel(app) !== "Version locale"
      && new URL(backup.href).pathname.endsWith('.zip');
  })()`, 'Direct Vercel launch and alternative ZIP: '+id);
 }
 for (const id of ['the-eyes','dossier-curien']) {
  await browser.evaluate(`selectApp(${JSON.stringify(id)})`);
  await verify(`(()=>{const a=apps.find(app=>app.id===${JSON.stringify(id)});const link=document.querySelector('#details a.primary-button');return link?.href===a.link && link.textContent.startsWith('Télécharger') && document.querySelector('#details').textContent.includes(a.launchInstructions)})()`, 'Confirmed local archive with instructions: '+id);
 }
 await browser.evaluate("selectApp('stargate-chevron')");
 await verify("!!document.querySelector('#details button.primary-button:disabled') && !document.querySelector('#details a.primary-button')",'Undistributed game does not expose a launch URL');
 await browser.evaluate("localStorage.setItem(storeKey,JSON.stringify([{id:'death-stranding-2d',link:'https://launcher-applications.vercel.app/assets/downloads/death-stranding-2d.zip',distributionLabel:'Télécharger le lanceur'},{id:'xion-operator-node',category:'Simulation'},{id:'souvenirs-retrouves',category:'Jeux'},{id:'diva-pulse',name:'Ma bibliothèque de rythme',link:'https://github.com/darknigthmare/Diva-Pulse',accessPolicy:'local-download',status:'GitHub · téléchargement local'},{id:'ragtime-rumble',name:'Ragtime Rumble — Complete Tour',link:'https://ragtime-rumble-complete-tour.vercel.app'}]));localStorage.setItem(favoriteKey,JSON.stringify(['diva-pulse','ragtime-rumble']))");
 await browser.call('Page.reload',{ignoreCache:true});
 await browser.waitFor("typeof apps!=='undefined' && illustrationsLoaded && apps.length===starterApps.length && nativeCoversLoaded");
 await verify("apps.find(a=>a.id==='xion-operator-node').category==='Jeux' && apps.find(a=>a.id==='souvenirs-retrouves').category==='Applications'",'Saved cards migrate to their new drawer');
 await browser.evaluate("selectApp('death-stranding-2d')");
 await verify("details.querySelector('a.primary-button')?.href==='https://death-stranding-2d.vercel.app/' && details.querySelector('a.primary-button').textContent==='Jouer' && details.querySelector('a.download-alternative')?.href.endsWith('/death-stranding-2d.zip')", 'A saved launcher ZIP migrates to the web edition with a secondary download');
 await browser.evaluate("selectApp('diva-pulse')");
 await verify("apps.find(a=>a.id==='diva-pulse').name==='Ma bibliothèque de rythme' && favorites.has('diva-pulse') && !apps.find(a=>a.id==='diva-pulse').accessPolicy && document.querySelector('#details a.primary-button')?.href==='https://diva-pulse.vercel.app/'",'Old local-only saved card gains public play and preserves custom name and favorite');
 await verify("apps.find(a=>a.id==='ragtime-rumble').name==='Ragtime Rumble — Édition originale' && apps.find(a=>a.id==='ragtime-rumble').link==='https://ragtime-rumble.vercel.app/' && apps.find(a=>a.id==='ragtime-rumble-complete-tour').link!==apps.find(a=>a.id==='ragtime-rumble').link && favorites.has('ragtime-rumble')",'Former official Ragtime label and URL migrate without merging distinct editions');
 await browser.evaluate("localStorage.setItem(storeKey,JSON.stringify([{id:'ragtime-rumble',name:'Mon boss musical'}]))");
 await browser.call('Page.reload',{ignoreCache:true});
 await browser.waitFor("typeof apps!=='undefined' && illustrationsLoaded && apps.length===starterApps.length && nativeCoversLoaded");
 await verify("apps.find(a=>a.id==='ragtime-rumble').name==='Mon boss musical'",'Ragtime custom name survives edition correction');
 await browser.evaluate("localStorage.clear()");
 await browser.call('Page.reload',{ignoreCache:true});
 await browser.waitFor("typeof apps!=='undefined' && illustrationsLoaded && apps.length===starterApps.length && nativeCoversLoaded");
 await verify("!adminMode && apps.every(a=>!a.previousPresentation && !a.previousPreview && !a.previousScreenshots.length)",'Public galleries omit historical archives');
 await selectMedia('resident-evil-bow-protocol','Écran titre réel du jeu');
 await verify("document.querySelector('.detail-media-label').textContent==='Écran titre réel du jeu' && !document.getElementById('details').textContent.includes('Codec, Side Ops')",'BOW native title and captions match game');
 const bowPreview=await selectMedia('resident-evil-bow-protocol','Aperçu de l’interface réelle');
 await verify(`document.querySelector('.detail-media-label').textContent==='Aperçu de l’interface réelle' && document.querySelector('.media-dot[data-detail-media="${bowPreview}"]').getAttribute('aria-pressed')==='true'`,'Gallery controls select the correct native preview');
 await browser.evaluate("selectApp('reclaimed-after-dark')");
 await verify("!document.getElementById('details').textContent.includes('sans GPS') && !document.querySelector('#details .capture-proof')",'Public game prose omits technical QA and unrelated GPS claims');
 await selectMedia('dont-look-when-they-say-soleil','Interface native du jeu');
 await verify("document.querySelector('.detail-media-label').textContent==='Interface native du jeu' && apps.find(a=>a.id==='dont-look-when-they-say-soleil').gallery.length===5",'Restored mini-game interface is not mislabeled as a title screen');
 await browser.evaluate("apps.push(normalizeApp({id:'browser-pending-fixture',name:'Fiche sans médias',category:'Jeux',link:'https://github.com/darknigthmare/launcher-applications',accessPolicy:'local-download',mediaPendingReview:true}));selectApp('browser-pending-fixture')");
 await verify("availabilityFor(apps.find(a=>a.id==='browser-pending-fixture'))==='À confirmer' && document.querySelector('[data-availability=\"À confirmer\"]') && document.querySelector('#details button.primary-button').disabled && document.querySelector('#details button.primary-button').textContent==='Adresse web à confirmer' && !document.querySelector('#details a.primary-button') && !document.getElementById('details').textContent.includes('installation')",'Unverified source repository is never presented as web play or installation');
 await browser.evaluate("apps=apps.filter(a=>a.id!=='browser-pending-fixture');selectApp('deadline-outbreak')");
 await browser.evaluate("selectApp('deadline-outbreak');document.getElementById('adminButton').click()");
 await browser.waitFor("apps.some(a=>a.previousPresentation)");
 await verify("!!document.querySelector('#details .capture-proof')",'Technical capture provenance remains available in edit mode');
 const beforeEdit=await browser.evaluate("(()=>{const a=apps.find(a=>a.id==='deadline-outbreak');return{illustration:a.illustration,gallery:JSON.stringify(a.gallery)}})()");
 await browser.evaluate("document.getElementById('editButton').click();document.getElementById('nameField').value='Nom personnalisé en édition';document.getElementById('submitAppButton').click()");
 await verify(`(()=>{const a=apps.find(a=>a.id==='deadline-outbreak');return a.name==='Nom personnalisé en édition' && a.illustration===${JSON.stringify(beforeEdit.illustration)} && JSON.stringify(a.gallery)===${JSON.stringify(beforeEdit.gallery)}})()`,'Editing a name preserves trusted illustration and native gallery');
 await browser.evaluate("document.getElementById('adminButton').click()");
 await verify("!adminMode && apps.every(a=>!a.previousPresentation && !a.previousPreview && !a.previousScreenshots.length)",'Leaving edit mode clears archives');
 await browser.evaluate("localStorage.setItem(storeKey, JSON.stringify([{id:'deadline-outbreak',name:'Mon nom personnalisé',link:'https://obsolete.invalid',mediaPendingReview:true,image:'',presentation:''}]));localStorage.setItem(favoriteKey,JSON.stringify(['deadline-outbreak']))");
 await browser.call('Page.reload',{ignoreCache:true});
 await browser.waitFor("typeof apps!=='undefined' && apps.find(a=>a.id==='deadline-outbreak')?.captureType==='real-gameplay' && illustrationsLoaded");
 await verify("apps.length===starterApps.length && apps.find(a=>a.id==='deadline-outbreak').mediaPendingReview===false && apps.find(a=>a.id==='deadline-outbreak').image.includes('/previews/') && apps.find(a=>a.id==='deadline-outbreak').link==='https://deadline-outbreak.vercel.app/' && favorites.has('deadline-outbreak') && apps.find(a=>a.id==='deadline-outbreak').name==='Mon nom personnalisé'",'Old stored catalogue receives official media and links while preserving favorite and custom name');
 await browser.evaluate("localStorage.setItem(storeKey, JSON.stringify([{id:'deadline-outbreak',name:'Couverture personnalisée',presentation:'assets/launcher-icon.svg',image:'assets/apple-touch-icon.png',illustration:'assets/illustrations/fake.png'}]))");
 await browser.call('Page.reload',{ignoreCache:true});
 await browser.waitFor("apps.find(a=>a.id==='deadline-outbreak')?.captureType==='real-gameplay' && illustrationsLoaded");
 await browser.evaluate("selectApp('deadline-outbreak')");
 await verify("mediaTargets(apps.find(a=>a.id==='deadline-outbreak'))[0].label==='Présentation personnalisée' && mediaTargets(apps.find(a=>a.id==='deadline-outbreak'))[1].label==='Aperçu personnalisé' && document.querySelector('.detail-media-label').textContent==='Présentation personnalisée' && apps.find(a=>a.id==='deadline-outbreak').presentation.endsWith('/assets/launcher-icon.svg') && !apps.find(a=>a.id==='deadline-outbreak').illustration.includes('fake.png')",'Custom stored media remains personalized after official gallery provenance loads');
 await verify("mediaTargets(apps.find(a=>a.id==='deadline-outbreak')).slice(2).every(t=>t.label!=='Présentation personnalisée' && t.label!=='Aperçu personnalisé') && apps.find(a=>a.id==='deadline-outbreak').gallery.length===5",'Official native screenshots remain available beside personalized images');
 await browser.evaluate("selectApp('massilia-cyberpunk')");
 await verify("!!document.querySelector('#details a[href=\"https://www.openstreetmap.org/copyright\"]') && document.getElementById('details').textContent.includes('OpenStreetMap contributors')",'Generated map-derived illustration retains its source credit');
 await browser.evaluate("document.getElementById('showcaseButton').click()");
 await verify("!!document.querySelector('#showcaseBody a[href=\"https://www.openstreetmap.org/copyright\"]')",'Showcase retains the map source attribution');
 await browser.evaluate("document.getElementById('showcaseDialog').close()");
 await browser.evaluate("localStorage.clear()");
 await browser.call('Page.reload',{ignoreCache:true});
 await browser.waitFor("apps.find(a=>a.id==='deadline-outbreak')?.captureType==='real-gameplay' && illustrationsLoaded");
 await browser.evaluate("selectApp('deadline-outbreak')");
 await mkdir(resolve(root,'.reports'),{recursive:true});
 await browser.waitFor("Array.from(document.querySelectorAll('.app-image img')).slice(0,3).every(img=>img.complete && img.naturalWidth>0)");
 await writeFile(resolve(root,'.reports/launcher-desktop.png'),await browser.capture());
 await browser.call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await verify("document.documentElement.scrollWidth<=390",'Mobile viewport has no page overflow');
 await browser.waitFor("nativeCoversLoaded");
 await browser.evaluate("selectApp('yautja-la-longue-chasse'); details.querySelector('[data-enlarge-media]').click()");
 await browser.waitFor("mediaViewer.open && viewerImage.naturalWidth > 0");
 await verify("document.activeElement.id === 'closeViewer' && getComputedStyle(viewerImage).objectFit === 'contain' && mediaViewer.scrollWidth <= mediaViewer.clientWidth && !viewerSource.hidden && viewerSource.href === nativeCovers.get(selectedId).source", 'Mobile image viewer shows the selected native cover at its own ratio with its credited source');
 await browser.call('Input.dispatchKeyEvent', {type:'keyDown',key:'ArrowRight',windowsVirtualKeyCode:39});
 await browser.call('Input.dispatchKeyEvent', {type:'keyUp',key:'ArrowRight',windowsVirtualKeyCode:39});
 await verify("viewer.index === 1 && viewerImage.alt.includes(viewer.items[1].label) && !viewerSource.hidden && viewerSource.href === viewer.items[1].source && viewerImage.src === viewer.items[1].url", 'Arrow key changes the image, caption and source together');
 await browser.call('Input.dispatchKeyEvent', {type:'keyDown',key:'Escape',windowsVirtualKeyCode:27});
 await browser.call('Input.dispatchKeyEvent', {type:'keyUp',key:'Escape',windowsVirtualKeyCode:27});
 await browser.waitFor("!mediaViewer.open && document.activeElement.matches('[data-enlarge-media]')");
 await verify("mediaViewById.get(selectedId) === 1", 'Escape returns focus to the detail and keeps the viewed image selected');
 await browser.evaluate("selectApp('deadline-outbreak');details.querySelector('[data-enlarge-media]').click();showViewerImage(1)");
 await verify("!viewer.items[1].source && viewerSource.hidden && !viewerSource.hasAttribute('href')", "The viewer removes the previous source when the new image has none");
 await browser.evaluate("mediaViewer.close()");
 await browser.call('Page.navigate',{url:await browser.evaluate("ficheUrl('the-tower-descent')")});
 await browser.waitFor("nativeCoversLoaded && selectedId === 'the-tower-descent' && details.querySelector('h2')?.textContent === 'The Tower Descent'");
 await verify("mediaTargets(apps.find(a=>a.id===selectedId)).filter(t=>t.source).length >= 4", 'Permalink on mobile opens the correct game and its three sourced scenes');
 await verify("new URL(details.querySelector('.fiche-link').href).searchParams.get('fiche') === selectedId", 'The detail provides a reusable link');
 await browser.evaluate("searchInput.value='metroidvania'; searchInput.dispatchEvent(new Event('input'))");
 await verify("filteredApps().some(a=>a.id === 'aliens-tantalus-frontier') && grid.textContent.toLowerCase().includes('metroidvania')", 'The precise genre is searchable and visible on game cards');
 await browser.evaluate("selectApp('the-tower-descent')");
 await browser.waitFor("details.querySelector('h2').textContent === 'The Tower Descent'");
 const mobile=await browser.call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
 await writeFile(resolve(root,'.reports/launcher-mobile.png'),Buffer.from(mobile.data,'base64'));
 for (const [entry, parent] of fightingEntries) {
  await navigateToFiche(entry);
  await verify(`grid.querySelector('.app-card.active')?.dataset.id === ${JSON.stringify(entry)}`,
    `Direct URL selects the fighting entry ${entry} on its catalogue page`);
  await followRelatedFiche(parent);
  await followRelatedFiche(entry);
 }

 for (const [filter, query, entry] of [
  ['Jouable en ligne', 'Armax', 'armax-relay-clash'],
  ['À télécharger', 'Dossier Curien', 'dossier-curien']
 ]) {
  await navigateToFiche(entry);
  await browser.evaluate(`searchInput.value = ${JSON.stringify(query)}; searchInput.dispatchEvent(new Event('input'))`);
  const button = `document.querySelector('[data-availability="${filter}"]')`;
  await browser.evaluate(`${button}.click()`);
  const expectedCard = `grid.querySelector('.app-card[data-id="${entry}"]')`;
  const activeFilter = `${button}?.getAttribute('aria-pressed') === 'true'`;
  await verify(`Boolean(${expectedCard}) && ${activeFilter}
    && new URL(location.href).searchParams.get('disponibilite') === ${JSON.stringify(filter)}`,
    `The ${filter} filter includes its matching fighting entry alongside text search`);
  await browser.call('Page.reload', {ignoreCache:true});
  await browser.waitFor(`typeof grid !== 'undefined' && Boolean(${expectedCard}) && ${activeFilter}`);
  await verify(`searchInput.value === ${JSON.stringify(query)}`, `The shareable ${filter} view restores its query and results`);
 }

 await browser.evaluate("document.querySelector('[data-availability=\"Jouable en ligne\"]').click()");
 await verify("!grid.querySelector('.app-card[data-id=\"dossier-curien\"]')",
   'The web-play filter excludes the download-only Dossier Curien');
 await browser.call('Page.navigate', {url:await browser.evaluate("new URL('/jouer/combat.html',location.origin).href")});
 await browser.waitFor("document.querySelector('#choices') && !document.querySelector('#choices').hidden");
 const documents = await browser.evaluate(`(async () => {
   const cache = await caches.open(${JSON.stringify(expectedShellCache)});
   return Promise.all(['/index.html','/jouer/combat.html'].map(async path => (await cache.match(path))?.text()));
 })()`);
 assert.ok(documents[0]?.includes('id="appGrid"') && documents[1]?.includes('id="choices"'), 'Le lecteur et le catalogue ont des documents hors ligne distincts');
 results.push('Le cache conserve séparément le lecteur de combat et l’accueil du launcher');
 await browser.call('Page.navigate', {url:await browser.evaluate("new URL('/dev.html',location.origin).href")});
 await browser.waitFor("document.querySelector('.frame img')?.naturalWidth > 0");
 await verify(`images.length === ${archivedFiles.length} && document.documentElement.scrollWidth <= innerWidth`, "Dev indexes every archived file and fits on mobile");
 await browser.evaluate("query.value='echos de la greve'; query.dispatchEvent(new Event('input')); type.value='Couverture'; type.dispatchEvent(new Event('change')); document.querySelector('.frame').click()");
 await browser.waitFor("viewer.open && document.querySelector('#full').naturalWidth > 0");
 await verify("document.querySelector('#title').textContent === 'Death Stranding 2D' && document.querySelector('#original').href.includes('/archives/1.21/')", "Dev finds the old Death Stranding cover without accents and opens its original");
 await browser.evaluate("viewer.close(); document.querySelector('#reset').click(); document.querySelector('.frame').click()");
 await browser.call('Input.dispatchKeyEvent', {type:'keyDown',key:'ArrowRight',windowsVirtualKeyCode:39});
 await verify("index === 1 && document.querySelector('#card').href.includes('fiche='+filtered[1].id)", "Dev updates the link to the current game on keyboard navigation");
 const report={testedAt:new Date().toISOString(),target:process.env.LAUNCHER_TEST_URL||'local static source',expectedShellCache,passed:results.length,results};
 await writeFile(resolve(root,'.reports/browser-smoke.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify(report,null,2));
} finally {await browser.close();if(server)await new Promise(resolve=>server.close(resolve));}

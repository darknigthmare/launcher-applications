Jouer sur cet ordinateur

Extrayez entièrement le ZIP dans un dossier de votre choix. Python 3.8 ou plus récent et un navigateur récent sont nécessaires.

Windows
Double-cliquez sur Jouer-Windows.cmd.

macOS et Linux
Ouvrez un terminal dans le dossier extrait et lancez :
    python3 Jouer.py

Le navigateur s’ouvre sur le jeu. Si rien ne s’ouvre, copiez l’adresse http://127.0.0.1 affichée dans la fenêtre du lanceur. Gardez cette fenêtre ouverte pendant la partie. Ctrl+C arrête le serveur.

Le premier accès à une scène ou à un contenu demande une connexion Internet. Le lanceur récupère ses fichiers dans la révision précise du projet indiquée dans game.json et les garde dans le dossier cache-jeu. Les contenus déjà chargés peuvent être réutilisés hors ligne. Conservez ce dossier pour éviter de les télécharger de nouveau.

Le lanceur réutilise si possible le même port local pour retrouver les sauvegardes du navigateur. Utilisez le même navigateur et le même profil pour les sessions suivantes. Pour choisir un port et afficher l’adresse sans ouvrir le navigateur, exécutez :
    python3 Jouer.py --no-browser --port 8765
Sous Windows, utilisez py -3 à la place de python3.

Édition complète hors ligne (avec Git)
Pour disposer aussi des scènes que vous n’avez pas encore ouvertes, vous pouvez récupérer la révision complète du projet. D’autres contenus du même dépôt seront téléchargés. Depuis le dossier du kit :

git init edition-complete
git -C edition-complete fetch --depth=1 https://github.com/REPOSITORY.git REVISION
git -C edition-complete checkout --detach FETCH_HEAD
python3 -m http.server 8000 --bind 127.0.0.1 --directory edition-complete

Ouvrez ensuite http://127.0.0.1:8000/ENTRY dans votre navigateur. Sous Windows, remplacez python3 par py -3. Une fois le dépôt téléchargé, ces fichiers sont disponibles sans connexion.

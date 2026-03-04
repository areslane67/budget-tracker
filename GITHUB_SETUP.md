# 🚀 Guide de Publication sur GitHub

Ce guide vous permet de publier votre projet **Budget Tracker** sur GitHub.

## 📋 Prérequis

1. **Compte GitHub** - Créez un compte si vous n'en avez pas
2. **Git configuré** - Vérifiez avec:
   ```bash
   git config --global user.name
   git config --global user.email
   ```
3. **Token d'accès personnel** (PAT) - Pour l'authentification HTTPS

## 🔧 Étapes de Publication

### 1️⃣ Créer un Repository sur GitHub

1. Allez sur [GitHub.com](https://github.com)
2. Cliquez sur **"+"** → **"New repository"**
3. Remplissez les informations:
   - **Repository name**: `budget-tracker` (ou votre nom)
   - **Description**: Budget Tracker - TP React (optionnel)
   - **Public** ou **Private** (selon les besoins)
   - **Ne cochez PAS** "Initialize this repository with a README"
4. Cliquez **"Create repository"**

### 2️⃣ Connecter votre Repository Local

Copiez les commandes affichées sur GitHub et exécutez-les dans votre terminal:

#### Option A: HTTPS (recommandé pour commencer)

```bash
cd "c:\Users\aresl\Desktop\Nouveau dossier (7)"

# Ajouter l'URL du repository distant
git remote add origin https://github.com/votre-username/budget-tracker.git

# Renommer la branche (si nécessaire)
git branch -M main

# Pousser le code vers GitHub
git push -u origin main
```

**Quand on vous demande le mot de passe:**
- Utilisateur: votre username GitHub
- Mot de passe: Votre token d'accès personnel (PAT)

#### Option B: SSH (pour les utilisateurs avancés)

```bash
git remote add origin git@github.com:votre-username/budget-tracker.git
git branch -M main
git push -u origin main
```

### 3️⃣ Créer un Token d'Accès Personnel (PAT)

Si vous utilisez HTTPS et n'avez pas encore de token:

1. Allez sur [GitHub Settings → Developer settings → Personal access tokens](https://github.com/settings/tokens)
2. Cliquez **"Generate new token"**
3. Donnez un nom: `budget-tracker-push`
4. Sélectionnez les scopes:
   - ✅ `repo` (accès complet aux repositories)
5. Cliquez **"Generate token"**
6. **Copiez le token immédiatement** (vous ne pourrez pas le revoir!)
7. Utilisez ce token comme mot de passe dans git

### 4️⃣ Vérifier le Push

Après le push, vérifiez sur GitHub:

```bash
# Voir la configuration
git remote -v

# Voir l'état
git status
```

Vous devriez voir:
```
origin  https://github.com/votre-username/budget-tracker.git (fetch)
origin  https://github.com/votre-username/budget-tracker.git (push)
```

## 📤 Pousser les Autres Branches

Après le premier push, poussez toutes les branches:

```bash
# Pousser une branche spécifique
git push origin feature/form
git push origin feature/list
git push origin feature/balance
git push origin feature/filter
git push origin feature/storage

# Ou pousser toutes les branches d'un coup
git push origin --all
```

## 🔄 Workflow Collaboratif avec GitHub

Maintenant que le repository est sur GitHub, voici le workflow complet:

```bash
# 1. Créer une branche pour une nouvelle fonctionnalité
git checkout -b feature/new-feature

# 2. Faire des changements et commits
git add .
git commit -m "feat(component): description"

# 3. Pousser la branche vers GitHub
git push origin feature/new-feature

# 4. Sur GitHub, créer une Pull Request (PR)
# - Allez sur GitHub.com
# - Cliquez sur "Compare & pull request"
# - Ajoutez une description
# - Cliquez "Create pull request"

# 5. Review et discussions
# Le partenaire review et fait des commentaires

# 6. Merge sur main
# - Cliquez "Merge pull request" sur GitHub
# - Confirmez le merge

# 7. Mettre à jour votre branche locale
git checkout main
git pull origin main
```

## 🛡️ Bonnes Pratiques

### Messages de Commit
```bash
# ✅ BON
git commit -m "feat(form): Add email validation"
git commit -m "fix(balance): Calculate savings rate correctly"
git commit -m "docs: Update README"

# ❌ BON
git commit -m "updates"
git commit -m "fixed stuff"
git commit -m "lol"
```

### Format des Branches
```bash
# ✅ BON
feature/form-validation
feature/balance-calculation
bugfix/storage-corruption
docs/readme-update

# ❌ MAUVAIS
feature
my-new-stuff
fix1, fix2
```

### Pull Requests
- Donnez un titre clair: `feat(form): Add email validation`
- Décrivez ce qui a été fait
- Liez les issues si applicable: `Fixes #123`
- Attendez la review avant de merger

## 📋 Checklist Finale

- [ ] Repository créé sur GitHub
- [ ] `git remote add origin ...` exécutée
- [ ] Code pushé vers main: `git push -u origin main`
- [ ] Toutes les branches poussées: `git push origin --all`
- [ ] README.md est visible sur GitHub
- [ ] Fichiers source sont présents
- [ ] Pas de dossiers `node_modules/` ou `dist/`

## 🆘 Dépannage

### "Permission denied (publickey)"
→ Problem SSH? Utilisez HTTPS à la place ou configurez les clés SSH

### "fatal: remote origin already exists"
→ Utilisez: `git remote set-url origin <new-url>`

### "Repository not found"
→ Vérifiez l'URL et votre accès au repository

### Impossible de pousser
→ Pull d'abord: `git pull origin main` puis `git push origin main`

## 🌟 Prochaines Étapes

1. **Ajouter un .gitignore**: Déjà inclus
2. **Ajouter une LICENSE**: Créez `LICENSE` fichier avec MIT
3. **Ajouter des issues**: Pour les bugs et features
4. **Configurer Actions**: Pour CI/CD (optionnel)
5. **Partager le lien**: Envoyez à votre partenaire!

---

**Besoin d'aide?**
- [GitHub Help](https://docs.github.com/)
- [Git Documentation](https://git-scm.com/doc)
- [Pro Git Book](https://git-scm.com/book/en/v2)

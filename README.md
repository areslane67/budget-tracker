# 💰 Budget Tracker - TP React

Une application de gestion de budget personnel conçue pour un projet étudiants de 8 heures.

## 🎯 Objectifs

- ✅ Ajouter des revenus et dépenses
- ✅ Voir le solde total avec statistiques
- ✅ Filtrer les transactions (tous/revenus/dépenses)
- ✅ Sauvegarder les données en localStorage
- ✅ Travail collaboratif avec Git & GitHub

## 🚀 Fonctionnalités

### Fonctionnalités Principales
- **Formulaire d'ajout** : Ajouter des transactions avec validation
- **Liste des transactions** : Tableau avec tri par date
- **Calcul du solde** : Total revenus, dépenses et solde
- **Filtrage** : Voir toutes les transactions ou filtrer par type
- **Persistance** : Les données sont sauvegardées automatiquement

### Bonus Implémentés
- 📊 Graphique de distribution (income vs expense)
- 📈 Statistiques avancées (taux d'épargne, moyenne transactionnelle)
- 🎨 Validation avancée du formulaire
- 📱 Design responsive (mobile, tablet, desktop)
- 🎯 UI moderne avec emojis et animations

## 📁 Structure du Projet

```
src/
├── components/
│   ├── TransactionForm.tsx      # Formulaire avec validation
│   ├── TransactionList.tsx      # Liste des transactions
│   ├── TransactionItem.tsx      # Élément de transaction
│   ├── Balance.tsx              # Statistiques et graphiques
│   └── Filter.tsx               # Filtres interactifs
├── styles/
│   ├── TransactionForm.css
│   ├── TransactionList.css
│   ├── TransactionItem.css
│   ├── Balance.css
│   ├── Filter.css
│   └── App.css
├── App.tsx                       # Composant principal
├── main.tsx                      # Point d'entrée
└── index.css                     # Styles globaux
```

## 🛠️ Technologie

- **React 19** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool et développement
- **CSS3** - Styling avec responsive design
- **localStorage** - Persistance des données

## 💾 Structure d'une Transaction

```typescript
{
  id: number;           // Timestamp unique
  title: string;        // Titre (1-100 caractères)
  amount: number;       // Montant (0.01 - 999999.99)
  type: 'income' | 'expense'; // Type
  date: string;         // Format: YYYY-MM-DD
}
```

## 🚀 Installation & Lancement

### Prérequis
- Node.js 18+
- npm ou yarn

### Installation

```bash
# Cloner le repository
git clone <votre-repo-url>
cd budget-tracker

# Installer les dépendances
npm install
```

### Développement

```bash
# Démarrer le serveur de développement
npm run dev
```

L'application sera accessible à `http://localhost:5173/`

### Build

```bash
# Créer une build de production
npm run build

# Prévisualiser la build
npm run preview
```

## 📝 Commits & Branches

### Stratégie Git

Le projet utilise une approche de **feature branches** exemplaire pour le travail en binôme:

```
main (production)
├── feature/setup         ✅ Structure initiale
├── feature/form          ✅ Formulaire + validation
├── feature/list          ✅ Liste + tri
├── feature/balance       ✅ Statistiques + graphiques
├── feature/filter        ✅ Filtres interactifs
└── feature/storage       ✅ Persistance localStorage
```

### Messages de Commits

Les commits suivent la convention **Conventional Commits**:

```
feat(form): Add enhanced validation
fix(balance): Calculate savings rate correctly
refactor(list): Optimize sorting algorithm
docs: Update README
```

### Workflow Collaboratif

```bash
# 1. Créer une branche
git checkout -b feature/ma-fonctionnalité

# 2. Faire des commits
git add .
git commit -m "feat(composant): Description"

# 3. Pousser
git push origin feature/ma-fonctionnalité

# 4. Créer une Pull Request sur GitHub
# 5. Review du partenaire
# 6. Merge vers main
```

## 📊 Commandes npm

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build production |
| `npm run preview` | Prévisualiser la build |
| `npm run lint` | Vérifier avec ESLint |

## 🎓 Concepts React Utilisés

- **Hooks** : `useState`, `useEffect`
- **Composants fonctionnels** : Tous les composants
- **Props** : Passage de données entre composants
- **State management** : Gestion centralisée dans App
- **useEffect** : Chargement/sauvegarde localStorage
- **Array methods** : `filter()`, `reduce()`, `map()`

## 💡 Améliorations Futures

- [ ] Édition de transactions
- [ ] Catégories personnalisées
- [ ] Graphiques avancés (Chart.js)
- [ ] Export PDF/CSV
- [ ] Synchronisation cloud
- [ ] Mode sombre
- [ ] Notifications toast

## 👥 Travail en Binôme - Répartition

### Étudiant A (Création du projet)
- TransactionForm (formulaire + validation)
- localStorage (persistance)
- Validation avancée

### Étudiant B (À intégrer)
- TransactionList (liste + tri)
- Balance (statistiques + graphiques)
- Filter (filtres interactifs)

### Ensemble
- Review code
- Merge des branches
- Tests finaux

## 📚 Ressources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

## 📄 Licence

MIT - Libre d'utilisation

## 👨‍💻 Auteurs

TP React - Budget Tracker (2026)

---

**Besoin d'aide?**
- Consultez la [documentation React](https://react.dev/)
- Vérifiez les [issues GitHub](../../issues)
- Créez une Pull Request avec vos suggestions!

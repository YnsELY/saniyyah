# 🤝 Guide de Contribution

Merci de votre intérêt pour contribuer à Islamic Reminders App ! Ce document explique comment contribuer efficacement au projet.

## 🌟 Comment Contribuer

### Types de Contributions Bienvenues

1. **🐛 Corrections de bugs**
2. **✨ Nouvelles fonctionnalités**
3. **📝 Amélioration de la documentation**
4. **🌍 Traductions**
5. **🎨 Améliorations UI/UX**
6. **📿 Nouvelles invocations (Dhikr)**
7. **🛍️ Nouveaux produits**
8. **⚡ Optimisations de performance**

## 🚀 Démarrage Rapide

### 1. Fork et Clone
```bash
# Fork le projet sur GitHub, puis :
git clone https://github.com/VOTRE-USERNAME/islamic-app.git
cd islamic-app
npm install
```

### 2. Créer une Branche
```bash
git checkout -b feature/ma-nouvelle-fonctionnalite
# ou
git checkout -b fix/correction-bug
```

### 3. Faire vos Modifications
- Suivez les conventions de code
- Testez vos modifications
- Ajoutez de la documentation si nécessaire

### 4. Commit et Push
```bash
git add .
git commit -m "feat: ajoute nouvelle fonctionnalité X"
git push origin feature/ma-nouvelle-fonctionnalite
```

### 5. Créer une Pull Request
- Allez sur GitHub
- Cliquez sur "New Pull Request"
- Décrivez vos modifications

## 📋 Conventions de Code

### TypeScript
```typescript
// ✅ BON
interface User {
  id: string;
  name: string;
  email: string;
}

const getUserById = async (id: string): Promise<User> => {
  // ...
}

// ❌ MAUVAIS
const getUser = (id) => {
  // Pas de types
}
```

### Nommage
- **Fichiers** : PascalCase pour les composants (`Button.tsx`)
- **Variables** : camelCase (`userName`, `isLoading`)
- **Constantes** : UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Types/Interfaces** : PascalCase (`UserProfile`, `DhikrCategory`)

### Structure des Composants
```typescript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface MyComponentProps {
  title: string;
  onPress: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({ title, onPress }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text.primary }]}>
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
```

### Commits
Utilisez [Conventional Commits](https://www.conventionalcommits.org/) :

```
feat: ajoute nouvelle fonctionnalité
fix: corrige bug de navigation
docs: met à jour README
style: améliore design du bouton
refactor: restructure le code de DhikrScreen
perf: optimise le chargement des images
test: ajoute tests pour Button component
chore: met à jour les dépendances
```

## 🌍 Ajouter une Traduction

### 1. Modifier `src/constants/translations.ts`
```typescript
export const translations = {
  fr: { /* ... */ },
  en: { /* ... */ },
  ar: {  // Nouvelle langue
    common: {
      loading: 'جار التحميل...',
      save: 'حفظ',
      // ...
    },
    // ...
  },
};
```

### 2. Mettre à jour le type `Language`
```typescript
// src/types/index.ts
export type Language = 'fr' | 'en' | 'ar';
```

### 3. Ajouter l'option dans Settings
```typescript
// src/screens/SettingsScreen.tsx
<TouchableOpacity onPress={() => setLanguage('ar')}>
  <Text>العربية</Text>
</TouchableOpacity>
```

## 📿 Ajouter des Invocations

Modifiez `src/data/dhikrData.ts` :

```typescript
{
  id: 'nouveau-dhikr',
  category: 'morning', // ou 'evening', 'prayer', etc.
  titleArabic: 'دُعَاءُ الصَّبَاح',
  titleTransliteration: 'Dua As-Sabah',
  titleTranslation: {
    fr: 'Invocation du matin',
    en: 'Morning Supplication',
  },
  textArabic: 'النص العربي الكامل',
  textTransliteration: 'Translittération complète',
  textTranslation: {
    fr: 'Traduction française complète',
    en: 'Complete English translation',
  },
  benefits: {
    fr: 'Bienfaits en français',
    en: 'Benefits in English',
  },
  repetitions: 3,
  source: 'Bukhari',
  scheduledTimes: [{ hour: 6, minute: 0, enabled: true }],
}
```

## 🛍️ Ajouter des Produits

Modifiez `src/data/productsData.ts` :

```typescript
{
  id: 'nouveau-produit',
  name: {
    fr: 'Nom du produit en français',
    en: 'Product name in English',
  },
  description: {
    fr: 'Description détaillée en français',
    en: 'Detailed description in English',
  },
  price: 29.99,
  currency: '€',
  imageUrl: 'https://...',
  category: 'musc', // ou 'books', 'prayer-items', etc.
  inStock: true,
  quantity: 50,
  rating: 4.8,
  reviews: 124,
}
```

## 🎨 Ajouter un Composant

### 1. Créer le fichier
```typescript
// src/components/MonComposant.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface MonComposantProps {
  // Props ici
}

export const MonComposant: React.FC<MonComposantProps> = (props) => {
  return (
    <View style={styles.container}>
      {/* Contenu */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
});
```

### 2. Exporter dans `src/components/index.ts`
```typescript
export { MonComposant } from './MonComposant';
```

## 🧪 Tests

### Tester manuellement
```bash
# Lancer l'app
npm start

# Tester sur Android
npm run android

# Tester sur iOS
npm run ios
```

### Points à vérifier
- [ ] Mode clair et sombre
- [ ] Langues FR et EN
- [ ] Navigation entre écrans
- [ ] Persistence des données
- [ ] Notifications
- [ ] Responsive sur différentes tailles

## 📝 Documentation

### Documenter votre code
```typescript
/**
 * Calcule le prix total du panier
 * @param items - Liste des articles dans le panier
 * @returns Le prix total avec 2 décimales
 */
const calculateTotal = (items: CartItem[]): number => {
  // ...
}
```

### Mettre à jour README
Si vous ajoutez une fonctionnalité majeure, mettez à jour le README.md

## ❓ Questions Fréquentes

### Comment tester les notifications ?
Les notifications ne fonctionnent pas sur simulateur iOS. Testez sur appareil réel.

### Comment changer les couleurs ?
Modifiez `src/constants/Colors.ts`

### Comment ajouter une nouvelle page ?
1. Créez le screen dans `src/screens/`
2. Ajoutez-le à la navigation dans `src/navigation/MainNavigator.tsx`
3. Mettez à jour les types dans `src/types/index.ts`

## 🐛 Signaler un Bug

### Template de Bug Report
```markdown
**Description**
Description claire du bug

**Reproduction**
1. Aller à '...'
2. Cliquer sur '...'
3. Faire défiler jusqu'à '...'
4. Voir l'erreur

**Comportement attendu**
Ce qui devrait se passer

**Screenshots**
Si applicable

**Environnement**
- Appareil: [ex. iPhone 12]
- OS: [ex. iOS 15.0]
- Version app: [ex. 1.0.0]
```

## 💡 Proposer une Fonctionnalité

### Template de Feature Request
```markdown
**Fonctionnalité**
Description claire de la fonctionnalité

**Problème résolu**
Quel problème cela résout-il ?

**Solution proposée**
Comment devrait-elle fonctionner ?

**Alternatives**
Avez-vous considéré d'autres solutions ?
```

## 📜 Code de Conduite

- Soyez respectueux et inclusif
- Acceptez les critiques constructives
- Concentrez-vous sur ce qui est le mieux pour la communauté
- Faites preuve d'empathie envers les autres

## 🎯 Priorités du Projet

### Haute Priorité
- Correction de bugs critiques
- Améliorations de performance
- Traductions manquantes

### Moyenne Priorité
- Nouvelles fonctionnalités
- Améliorations UI/UX
- Documentation

### Basse Priorité
- Refactoring non-critique
- Fonctionnalités expérimentales

## 📞 Besoin d'Aide ?

- Ouvrez une [Issue](https://github.com/USERNAME/islamic-app/issues)
- Rejoignez les [Discussions](https://github.com/USERNAME/islamic-app/discussions)
- Consultez la [Documentation](https://github.com/USERNAME/islamic-app/wiki)

---

**Merci de contribuer à Islamic Reminders App ! 🙏**

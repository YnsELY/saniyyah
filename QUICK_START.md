# 🚀 Guide de Démarrage Rapide

## Installation en 3 étapes

### 1. Installer les dépendances
```bash
cd islamic-app
npm install
```

### 2. Lancer l'application
```bash
npm start
```

### 3. Tester l'application
- Scannez le QR code avec l'app **Expo Go** sur votre téléphone
- OU appuyez sur `a` pour Android, `i` pour iOS (avec simulateur)
- OU appuyez sur `w` pour ouvrir dans le navigateur

## 📱 Tester sur Téléphone

### iOS
1. Téléchargez [Expo Go](https://apps.apple.com/app/expo-go/id982107779) depuis l'App Store
2. Scannez le QR code avec l'appareil photo
3. L'app s'ouvrira dans Expo Go

### Android
1. Téléchargez [Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent) depuis le Play Store
2. Ouvrez Expo Go et scannez le QR code
3. L'app démarrera automatiquement

## 🎨 Personnalisation Rapide

### Changer les couleurs
Éditez `src/constants/Colors.ts`:
```typescript
primary: {
  deepGreen: '#006400',  // Votre couleur principale
  // ...
}
```

### Ajouter des invocations
Éditez `src/data/dhikrData.ts` et ajoutez vos dhikrs:
```typescript
{
  id: 'nouveau-dhikr',
  category: 'morning',
  titleArabic: '...',
  // ...
}
```

### Ajouter des produits
Éditez `src/data/productsData.ts` et ajoutez vos produits:
```typescript
{
  id: 'nouveau-produit',
  name: { fr: '...', en: '...' },
  // ...
}
```

### Modifier les traductions
Éditez `src/constants/translations.ts`:
```typescript
fr: {
  common: {
    // Vos traductions françaises
  }
}
```

## 🔧 Commandes Utiles

```bash
# Démarrer le serveur de développement
npm start

# Lancer sur Android
npm run android

# Lancer sur iOS (Mac uniquement)
npm run ios

# Lancer sur le web
npm run web

# Nettoyer le cache
npm start -- --clear

# Build pour production (Android)
npx eas build --platform android

# Build pour production (iOS)
npx eas build --platform ios
```

## 📂 Fichiers Importants

| Fichier | Description |
|---------|-------------|
| `App.tsx` | Point d'entrée de l'application |
| `app.json` | Configuration Expo (nom, icône, etc.) |
| `src/constants/Colors.ts` | Palette de couleurs |
| `src/constants/Typography.ts` | Configuration des polices |
| `src/data/dhikrData.ts` | Données des invocations |
| `src/data/productsData.ts` | Données des produits |
| `src/constants/translations.ts` | Traductions FR/EN |

## 🐛 Problèmes Courants

### Les polices ne se chargent pas
```bash
npm start -- --clear
```

### Erreur de navigation
Vérifiez que toutes les dépendances de navigation sont installées:
```bash
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack
```

### Notifications ne fonctionnent pas
Les notifications ne fonctionnent pas dans le simulateur iOS. Testez sur un appareil réel.

### Problème de cache
```bash
npm start -- --clear
# ou
rm -rf node_modules
npm install
```

## 📖 Documentation

- [Documentation Expo](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native](https://reactnative.dev/)

## 💡 Conseils

1. **Utilisez le mode Hot Reload** : Les modifications apparaissent automatiquement
2. **Testez sur appareil réel** : Meilleure expérience que simulateur
3. **Consultez les logs** : `console.log()` apparaît dans le terminal
4. **Mode Debug** : Secouez le téléphone pour ouvrir le menu développeur

## 🎯 Prochaines Étapes

1. Personnalisez les couleurs et le logo
2. Ajoutez vos propres invocations
3. Configurez les notifications
4. Ajoutez vos produits
5. Testez toutes les fonctionnalités
6. Préparez pour la production avec EAS Build

---

**Besoin d'aide ?** Consultez le README.md complet ou ouvrez une issue sur GitHub.

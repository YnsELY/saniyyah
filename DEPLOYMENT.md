# 📦 Guide de Déploiement

## Préparation pour la Production

### 1. Configurer EAS (Expo Application Services)

```bash
# Installer EAS CLI
npm install -g eas-cli

# Se connecter à Expo
eas login

# Configurer le projet
eas build:configure
```

### 2. Modifier app.json pour la production

Assurez-vous que `app.json` contient :
- Un nom d'application unique
- Des identifiants de bundle corrects (iOS) et package (Android)
- Une version correcte
- Les permissions nécessaires

### 3. Préparer les Assets

#### Logo / Icône
- Taille recommandée : **1024x1024px** (PNG avec transparence)
- Placez-le dans `assets/icon.png`

#### Splash Screen
- Taille recommandée : **1284x2778px** (PNG)
- Placez-le dans `assets/splash-icon.png`

#### Adaptive Icon (Android)
- Taille : **1024x1024px** (PNG avec transparence)
- Placez-le dans `assets/adaptive-icon.png`

## Build Android (APK/AAB)

### Build de développement
```bash
eas build --platform android --profile development
```

### Build de production
```bash
eas build --platform android --profile production
```

### Build APK pour test
```bash
eas build --platform android --profile preview
```

## Build iOS (IPA)

### Prérequis
- Compte Apple Developer (99$/an)
- Certificats et profils de provisioning

### Build de développement
```bash
eas build --platform ios --profile development
```

### Build de production
```bash
eas build --platform ios --profile production
```

## Publication sur les Stores

### Google Play Store

1. **Créer un compte développeur** ($25 unique)
   - Allez sur [Google Play Console](https://play.google.com/console)

2. **Préparer les assets**
   - Icône : 512x512px
   - Screenshots : au moins 2 (portrait et paysage)
   - Feature graphic : 1024x500px
   - Description courte (80 caractères max)
   - Description longue (4000 caractères max)

3. **Upload l'APK/AAB**
   ```bash
   eas build --platform android --profile production
   ```

4. **Remplir les informations**
   - Nom de l'app
   - Catégorie : Lifestyle ou Education
   - Description
   - Screenshots
   - Politique de confidentialité
   - Classification du contenu

5. **Soumettre pour review**

### Apple App Store

1. **Compte Apple Developer requis** (99$/an)
   - [developer.apple.com](https://developer.apple.com)

2. **App Store Connect**
   - Créez une nouvelle app sur [App Store Connect](https://appstoreconnect.apple.com)

3. **Préparer les assets**
   - Icône : 1024x1024px
   - Screenshots iPhone : 6.7", 6.5", 5.5"
   - Screenshots iPad (optionnel)
   - Description (4000 caractères max)

4. **Build et upload**
   ```bash
   eas build --platform ios --profile production
   eas submit --platform ios
   ```

5. **Informations requises**
   - Nom de l'app
   - Catégorie primaire : Lifestyle ou Reference
   - Mots-clés
   - URL support
   - URL politique de confidentialité
   - Classification d'âge

6. **Soumettre pour review**

## Configuration Expo Updates

Pour les mises à jour OTA (Over-The-Air) :

```bash
# Publier une mise à jour
eas update --branch production --message "Description de la mise à jour"

# Publier sur un channel spécifique
eas update --channel production
```

## Variables d'Environnement

Créez un fichier `.env` pour les variables sensibles :

```env
# API Keys (si nécessaire dans le futur)
# API_BASE_URL=https://api.example.com
# STRIPE_PUBLIC_KEY=pk_live_...
```

## Checklist Pré-Publication

### Fonctionnalités
- [ ] Toutes les fonctionnalités testées
- [ ] Mode clair et sombre fonctionnent
- [ ] Notifications programmées fonctionnent
- [ ] Transitions entre écrans fluides
- [ ] Panier d'achat fonctionne
- [ ] Persistence des données OK
- [ ] Changement de langue fonctionne

### Performance
- [ ] Pas de ralentissements
- [ ] Images optimisées
- [ ] Temps de chargement acceptable
- [ ] Pas de fuites mémoire

### UI/UX
- [ ] Design cohérent
- [ ] Responsive sur différentes tailles
- [ ] Messages d'erreur clairs
- [ ] Loading states visibles
- [ ] États vides gérés

### Légal
- [ ] Politique de confidentialité rédigée
- [ ] Conditions d'utilisation rédigées
- [ ] Conformité RGPD (si applicable)
- [ ] Permissions Android/iOS justifiées

### Assets
- [ ] Icône app (1024x1024)
- [ ] Splash screen
- [ ] Screenshots (minimum 2)
- [ ] Feature graphic (Android)
- [ ] Description store rédigée

### Sécurité
- [ ] Pas de clés API hardcodées
- [ ] Variables sensibles dans .env
- [ ] Validation des inputs
- [ ] Gestion sécurisée des données

## Mise à Jour d'une App Existante

```bash
# 1. Incrémenter la version dans app.json
# "version": "1.0.1"

# 2. Build la nouvelle version
eas build --platform android --profile production
eas build --platform ios --profile production

# 3. Soumettre aux stores
eas submit --platform android
eas submit --platform ios
```

## Rollback en Cas de Problème

```bash
# Annuler la dernière mise à jour OTA
eas update --branch production --message "Rollback" --republish
```

## Monitoring et Analytics

### Options recommandées
- **Sentry** : Monitoring d'erreurs
- **Firebase Analytics** : Analytics
- **Firebase Crashlytics** : Crash reporting

### Installation Sentry (optionnel)
```bash
npm install @sentry/react-native
eas build:configure
```

## Support Utilisateurs

Préparez :
- Email de support : support@votreapp.com
- URL politique de confidentialité
- URL conditions d'utilisation
- FAQ
- Système de feedback in-app

## Ressources Utiles

- [Expo Documentation](https://docs.expo.dev/)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [EAS Submit](https://docs.expo.dev/submit/introduction/)
- [Google Play Console](https://play.google.com/console)
- [App Store Connect](https://appstoreconnect.apple.com)

---

**Bonne chance pour votre lancement ! 🚀**

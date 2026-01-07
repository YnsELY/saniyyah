# Islamic Reminders App 📿

Une application mobile religieuse complète développée avec React Native et Expo, offrant des rappels quotidiens d'invocations (Dhikr), une boutique de produits islamiques, et bien plus encore.

## 🌟 Fonctionnalités

### 📿 Rappels et Invocations (Dhikr)
- Invocations quotidiennes en arabe avec translittération et traduction
- Catégories : Matin, Soir, Prière, Général, Sommeil, Voyage
- Système de suivi : marquer comme "fait" ou "à revoir"
- Notifications programmables pour chaque invocation
- Bienfaits et sources authentiques pour chaque dhikr

### 🛍️ Boutique
- Produits islamiques (musc, livres, articles de prière)
- Images, descriptions, prix et avis
- Système de panier d'achat
- Filtrage par catégorie

### ⚙️ Paramètres
- Mode clair / sombre automatique
- Support multilingue (Français / English)
- Gestion des notifications
- Préférences son et vibration

## 🎨 Design

### Palette de Couleurs
- **Vert profond** : `#006400` (principal)
- **Doré** : `#D4AF37` (accent)
- Dégradés verts et dorés pour les boutons et en-têtes
- Mode clair : fond blanc, textes noirs
- Mode sombre : fond noir, textes blancs

### Typographie
- **Corps de texte** : Inter (sans-serif)
- **Titres** : Merriweather (serif élégant)
- Tailles optimisées pour mobile
- Support texte arabe avec grande lisibilité

## 🚀 Installation

### Prérequis
- Node.js (v16 ou supérieur)
- npm ou yarn
- Expo CLI
- iOS Simulator (Mac) ou Android Studio / Émulateur Android

### Installation des dépendances

```bash
cd islamic-app
npm install
```

### Lancer l'application

#### Développement avec Expo Go

```bash
# Démarrer le serveur de développement
npm start

# Ou directement sur Android
npm run android

# Ou directement sur iOS (Mac uniquement)
npm run ios

# Ou sur le web
npm run web
```

#### Scanner le QR Code
1. Lancez `npm start`
2. Installez l'app Expo Go sur votre téléphone ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
3. Scannez le QR code affiché dans le terminal

## 📁 Structure du Projet

```
islamic-app/
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── Button.tsx       # Bouton personnalisé avec dégradés
│   │   ├── Card.tsx         # Carte de contenu
│   │   ├── DhikrCard.tsx    # Carte d'invocation
│   │   ├── ProductCard.tsx  # Carte de produit
│   │   └── Header.tsx       # En-tête avec dégradé
│   ├── screens/             # Écrans de l'application
│   │   ├── HomeScreen.tsx   # Écran d'accueil
│   │   ├── DhikrScreen.tsx  # Liste des dhikrs
│   │   ├── DhikrDetailScreen.tsx  # Détail d'un dhikr
│   │   ├── ShopScreen.tsx   # Boutique
│   │   ├── ProductDetailScreen.tsx  # Détail produit
│   │   └── SettingsScreen.tsx  # Paramètres
│   ├── navigation/          # Configuration navigation
│   │   └── MainNavigator.tsx
│   ├── contexts/            # Contextes React
│   │   ├── ThemeContext.tsx      # Gestion thème
│   │   ├── LanguageContext.tsx   # Gestion langue
│   │   ├── DhikrContext.tsx      # Gestion dhikrs
│   │   └── CartContext.tsx       # Gestion panier
│   ├── constants/           # Constantes
│   │   ├── Colors.ts        # Palette de couleurs
│   │   ├── Typography.ts    # Configuration typographie
│   │   └── translations.ts  # Traductions FR/EN
│   ├── data/                # Données de l'app
│   │   ├── dhikrData.ts     # Invocations
│   │   └── productsData.ts  # Produits
│   ├── types/               # Types TypeScript
│   │   └── index.ts
│   └── utils/               # Utilitaires
│       └── notifications.ts # Gestion notifications
├── App.tsx                  # Point d'entrée
├── app.json                 # Configuration Expo
└── package.json             # Dépendances
```

## 🔧 Technologies Utilisées

- **React Native** : Framework mobile
- **Expo** : Plateforme de développement
- **TypeScript** : Typage statique
- **React Navigation** : Navigation
- **AsyncStorage** : Stockage local
- **Expo Notifications** : Notifications locales
- **Expo Linear Gradient** : Dégradés
- **Expo Font** : Polices personnalisées

## 📱 Fonctionnalités Avancées

### Notifications Locales
Les notifications sont programmées pour rappeler les invocations aux heures configurées :
- Notifications répétées quotidiennement
- Son et vibration personnalisables
- Désactivation par invocation

### Persistance des Données
- État des dhikrs sauvegardé localement
- Panier d'achat persistant
- Préférences utilisateur sauvegardées

### Support Multilingue
- Français
- English
- Facile d'ajouter d'autres langues dans `src/constants/translations.ts`

## 🎯 Prochaines Étapes (Améliorations Futures)

- [ ] Lecture audio des invocations
- [ ] Widget home screen
- [ ] Statistiques de progression
- [ ] Partage sur réseaux sociaux
- [ ] Mode hors ligne complet
- [ ] Synchronisation cloud
- [ ] Paiement en ligne pour la boutique
- [ ] Plus de langues (Arabe, etc.)

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.

## 📞 Contact

Pour toute question ou suggestion, n'hésitez pas à ouvrir une issue sur GitHub.

---

**Développé avec ❤️ pour la communauté musulmane**

# Web3 App

This is a React Native project with integrated Web3 capabilities using [Reown AppKit (formerly WalletConnect)](https://reown.com/appkit).

## 🚀 Getting Started

### Prerequisites
- Node.js >= 22.11.0
- React Native environment set up ([Guide](https://reactnative.dev/docs/environment-setup))
- CocoaPods (for iOS)

### Installation
1. Clone the repository and install dependencies:
```sh
npm install
# OR
yarn install
```

2. Install iOS Pods:
```sh
cd ios && pod install && cd ..
```

### Running the App
Start the Metro bundler:
```sh
npm start
```
Run on Android or iOS:
```sh
npm run android
# OR
npm run ios
```

---

## 🔗 Wallet Connect (Reown AppKit) Integration

This project uses `@reown/appkit-react-native` to allow users to connect their Web3 wallets. Below is the documentation on how it is implemented in this codebase.

### 1. Dependencies

The following key packages are installed to support AppKit:
- `@reown/appkit-react-native`: Core AppKit UI and logic.
- `@reown/appkit-ethers-react-native`: Ethers adapter for AppKit.
- `@walletconnect/react-native-compat`: Compatibility layer for React Native (crypto polyfills, etc.).
- `viem` & `ethers`: Web3 utilities and interactions.
- `@react-native-async-storage/async-storage`: Used for session persistence.

### 2. Configuration (`src/config/AppKitConfig.ts`)

The AppKit configuration is centralized in `src/config/AppKitConfig.ts`. 

- **Polyfills**: We import `@walletconnect/react-native-compat` at the very top to ensure React Native environment compatibility.
- **Custom Storage**: A `customStorage` object is created implementing the AppKit `Storage` interface. This uses `@react-native-async-storage/async-storage` to ensure session data (like connected wallets) persists across app restarts securely.
- **Adapter & Networks**: We use the `EthersAdapter` and configure it for networks like `mainnet` and `polygon`.
- **Project ID**: The Reown `projectId` is configured here to authenticate with WalletConnect's cloud relays.

### 3. Provider Setup (`App.tsx`)

In `App.tsx`, the application is wrapped with the necessary providers to make AppKit available globally:

- `AppKitProvider`: Wraps the main application and takes the `appKit` instance we created in the config file.
- `<AppKit />`: This is the global modal component. It is placed at the root level (inside `AppKitProvider`) so it can be summoned from anywhere in the app.

### 4. Usage

To trigger the connection modal, the `<AppKitButton />` component is used. In this project, it is placed in the `AppContent` component inside `App.tsx`. 

When pressed, it will automatically open the AppKit modal, allowing the user to select their preferred wallet and connect to the app.

```tsx
import { AppKitButton } from '@reown/appkit-react-native';

// Inside your component
<AppKitButton />
```

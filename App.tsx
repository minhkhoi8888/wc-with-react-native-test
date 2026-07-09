/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { appKit } from './src/config/AppKitConfig';
import {
  AppKit,
  AppKitButton,
  AppKitProvider,
} from '@reown/appkit-react-native';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <AppKitProvider instance={appKit}>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppContent />
        <AppKit />
      </AppKitProvider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.buttonContainer,
          { paddingTop: safeAreaInsets.top + 20 },
        ]}
      >
        <AppKitButton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
});

export default App;

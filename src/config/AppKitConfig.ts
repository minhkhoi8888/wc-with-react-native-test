import '@walletconnect/react-native-compat';
import { createAppKit } from '@reown/appkit-react-native';
import type { Storage } from '@reown/appkit-react-native';
import { EthersAdapter } from '@reown/appkit-ethers-react-native';
import { mainnet, polygon } from 'viem/chains';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Custom Storage implementation based on the Storage interface
const customStorage: Storage = {
  getKeys: async () => {
    return (await AsyncStorage.getAllKeys()) as string[];
  },
  getEntries: async <T = any>() => {
    const keys = await AsyncStorage.getAllKeys();
    const entries = await AsyncStorage.multiGet(keys);
    return entries.map(([key, value]) => {
      let parsedValue: T;
      try {
        parsedValue = value !== null ? JSON.parse(value) : undefined;
      } catch {
        parsedValue = value as unknown as T;
      }
      return [key, parsedValue];
    }) as [string, T][];
  },
  getItem: async <T = any>(key: string) => {
    const value = await AsyncStorage.getItem(key);
    if (value === null) return undefined;

    try {
      return JSON.parse(value) as T;
    } catch {
      return value as unknown as T;
    }
  },
  setItem: async <T = any>(key: string, value: T) => {
    const stringValue =
      typeof value === 'string' ? value : JSON.stringify(value);
    await AsyncStorage.setItem(key, stringValue);
  },
  removeItem: async (key: string) => {
    await AsyncStorage.removeItem(key);
  },
};

// 1. Get projectId from https://cloud.reown.com
const projectId = '833c14da4f09299fb2d172f1be44278f';

// 2. Initialize Adapter
const ethersAdapter = new EthersAdapter();

// 3. Create config
const metadata = {
  name: 'Web3App',
  description: 'AppKit Example',
  url: 'https://reown.com/appkit', // origin must match your domain & subdomain
  icons: ['https://avatars.githubusercontent.com/u/179229932'],
  redirect: {
    native: 'myapp://',
    universal: 'https://reown.com',
  },
};

const networks = [mainnet, polygon];

export const appKit = createAppKit({
  projectId,
  networks,
  defaultNetwork: mainnet,
  adapters: [ethersAdapter],
  metadata,
  storage: customStorage,
});

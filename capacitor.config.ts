import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.healthcare.manager',
  appName: 'HealthCare Manager',
  webDir: 'dist',
  ios: {
    contentInset: 'automatic',
    scrollEnabled: true,
  },
  server: {
    iosScheme: 'https',
  },
};

export default config;

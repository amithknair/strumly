import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.strumly.app',
  appName: 'Strumly',
  webDir: 'dist',
  ios: {
    // the web view fills the screen; the app pads for the notch and home indicator itself
    contentInset: 'never',
    backgroundColor: '#F2F2F7',
    preferredContentMode: 'mobile',
  },
};

export default config;

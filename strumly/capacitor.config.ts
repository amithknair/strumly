import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.strumly.app',
  appName: 'Strumly',
  webDir: 'dist',
  // CAP_DEV=1 npx cap sync ios  → the iOS app loads the Vite dev server (simulator only; hot reload)
  ...(process.env.CAP_DEV ? { server: { url: 'http://localhost:5173', cleartext: true } } : {}),
  ios: {
    // the web view fills the screen; the app pads for the notch and home indicator itself
    contentInset: 'never',
    backgroundColor: '#F2F2F7',
    preferredContentMode: 'mobile',
  },
};

export default config;

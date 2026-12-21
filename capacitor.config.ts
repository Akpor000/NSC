import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.neropay.mobile',
  appName: 'NeroPay',
  webDir: 'www',
  server: {
    url: 'https://neropay-mobile-4bje7h.v2.appdeploy.ai/',
    cleartext: false,
    androidScheme: 'https'
  },
  android: { allowMixedContent: false }
};
export default config;

import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.neropay.mobile',
  appName: 'NeroPay',
  webDir: 'www',
  android: {
    allowMixedContent: false
  }
};

export default config;

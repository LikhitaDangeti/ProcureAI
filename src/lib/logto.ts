import { LogtoConfig } from '@logto/react';

export const logtoConfig: LogtoConfig = {
  endpoint: import.meta.env.VITE_LOGTO_ENDPOINT || 'https://auth.aura-platform.io',
  appId: import.meta.env.VITE_LOGTO_APP_ID || 'aura-app-demo-id',
};

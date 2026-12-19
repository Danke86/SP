import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  vite: () => ({
    plugins: [tailwindcss()],
  }),
  manifest: {
    action: {},
    permissions: [
      'sidePanel',
      'scripting',
      'storage',
    ],
    icons: {
      16: 'icon/16.png',
      24: 'icon/24.png',
      32: 'icon/32.png',
      64: 'icon/64.png',
      128: 'icon/128.png',
      256: 'icon/256.png',
      512: 'icon/512.png',
    },
    side_panel: {
      default_path: 'sidepanel.html',
    },
    commands: {
      _execute_action: {
        suggested_key: {
          default: 'Alt+B',
        },
      },
    },
    host_permissions: [
      "http://*/*",
      "https://*/*",
    ],
  },
  modules: ['@wxt-dev/module-react'],
});

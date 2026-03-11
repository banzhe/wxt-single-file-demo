import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifest: {
    permissions: ['activeTab', 'tabs', 'downloads', 'scripting', 'declarativeNetRequest'],
    host_permissions: ['<all_urls>'],
    action: {
      default_title: '保存当前页面',
    },
  },
});
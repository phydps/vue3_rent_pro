import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';

import { viteMockServe } from 'vite-plugin-mock';

import Components from 'unplugin-vue-components/vite';
import { VantResolver } from 'unplugin-vue-components/resolvers';

import path from 'path';
const { VITE_APP_PROXY_API } = loadEnv("development", "./");

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    viteMockServe({
      mockPath: 'mock', // mock文件的存放路径，相对于项目根目录
      localEnabled: true, // 是否在本地开发环境下启用mock
      prodEnabled: false, // 是否在生产环境下启用mock（通常不启用）
      injectCode: `
        import { setupProdMockServer } from '../mock/_createProductionServer';
        setupProdMockServer();
      `,
    }),
    // 其他插件...
    Components({
      resolvers: [VantResolver()],
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  server: {
    proxy: {
      // 请求接口
      '/backend_api': VITE_APP_PROXY_API ? {
        target: VITE_APP_PROXY_API,
        changeOrigin: true,
        secure: true,
        // remove path
        rewrite: (path) => path.replace("/backend_api/", '/')
      }:{}
    },
  }
})

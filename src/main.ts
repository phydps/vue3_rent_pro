import { createApp } from 'vue'
import App from './App.vue'
// import { createPinia } from 'pinia';
// const pinia = createPinia()
import "@/assets/scss/main.scss";
import router from '@/router/index.ts';

const app = createApp(App)
import 'vant/lib/index.css';
// import './style.css'

// import { useVantHookComponents } from "./components/vant/index.ts";
// useVantHookComponents(app);


import { mockXHR } from "@/mock/index";

// 判断开发环境
if(import.meta.env.NODE_ENV=="mock"){
	mockXHR();
}
 
// app.use(pinia)
app.use(router)

app.mount('#app')

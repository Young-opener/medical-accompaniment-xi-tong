import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import './style.css'
import App from './App.vue'
import router from './router'
import store from './store'
import PanelHead from './components/panelHead.vue'

/**
 * 路由持久化+动态路由恢复
 * 应用启动时从localStorage恢复路由配置，实现刷新页面后路由不丢失
 * 支持多级路由的动态添加，提升用户体验
 */
const storeageStore = localStorage.getItem('v3pz')
if (storeageStore) {
  store.commit('dynamicMenu', JSON.parse(storeageStore).menu.routerList)
  store.state.menu.routerList.forEach(item => {
    router.addRoute("main", item) // 动态添加路由到主路由下
  })
}

/**
 * 路由守卫-权限控制
 * 全局路由守卫实现：
 * 1. 未登录用户访问非登录页 → 重定向到登录页
 * 2. 已登录用户访问登录页 → 重定向到首页
 * 3. 基于token的认证机制
 */
router.beforeEach((to, from) => {
  const token = localStorage.getItem('token')
  console.log(token, 'token')
  //非登陆页面token不存在
  if (to.path !== '/login' && !token) {
    return '/login'
  } else if (token && to.path === '/login') {
    //已登录状态访问login跳转首页
    return '/dashboard'
  } else {
    return true
  }
})

const app = createApp(App)
//路由注入需要在挂载前执行

//图标全局引入
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.component('PanelHead', PanelHead)

app.use(ElementPlus)
app.use(router)
app.use(store)
app.mount('#app')

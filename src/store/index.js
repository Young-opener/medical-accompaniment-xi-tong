import { createStore } from 'vuex'
import menu from './menu'
import createPersistedState from 'vuex-persistedstate'

/**
 * Vuex状态持久化
 * 使用vuex-persistedstate插件实现状态持久化
 * 功能：
 * 1. 自动将Vuex状态保存到localStorage
 * 2. 页面刷新后自动恢复状态
 * 3. 避免用户刷新后丢失菜单、标签页等状态
 * 4. 提升用户体验，无需重新登录和配置
 */
export default createStore({
    plugins: [new createPersistedState({
        storage: window.localStorage,
        key: 'v3pz' // 存储的key名称
    })],
    modules: {
        menu
    }
})
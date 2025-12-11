/**
 * 状态持久化初始化
 * 从localStorage恢复菜单状态，实现刷新后状态保持
 */
const state = localStorage.getItem('v3pz') ? localStorage.getItem('v3pz').menu : {
  isCollapse: false,
  selectMenu: [],
  routerList: [],
  menuActive: '1-1'
}

const mutations = {
  // 侧边栏折叠/展开切换
  collapseMenu(state) {
    state.isCollapse = !state.isCollapse
  },
  /**
   * Tab标签页管理
   * 点击菜单时自动添加到标签页，避免重复添加相同页面
   * 实现类似浏览器标签页的多页面管理功能
   */
  addMenu(state, payload) {
    if (state.selectMenu.findIndex(item => item.path === payload.path) === -1) {
      state.selectMenu.push(payload)
    }
  },
  //更新当前激活的菜单项
  updateMenuActive(state, value) {
    state.menuActive = value
  },
  //关闭标签页
  closeMenu(state, item) {
    const index = state.selectMenu.findIndex(val => val.name === item.name)
    state.selectMenu.splice(index, 1)
  },
  /**
   * 动态路由加载 + 组件懒加载
   * 1. 使用 import.meta.glob 实现组件批量懒加载，提升首屏加载速度
   * 2. 递归处理多级路由结构，支持无限层级菜单
   * 3. 根据后端返回的权限数据动态生成路由配置
   * 4. 实现真正的按需加载，减少打包体积
   */
  dynamicMenu(state, payload) {
    //Vite的glob导入：批量导入所有Vue组件，实现懒加载
    const modules = import.meta.glob('../views/**/**/*.vue')
    //递归函数：处理多级路由结构
    function routerSet(router) {
      router.forEach(route => {
        //判断没有子菜单，拼接路由数据
        if (!route.children) {
          const url = `../views${route.meta.path}/index.vue`;
          //动态绑定组件，实现懒加载
          route.component = modules[url]
        } else {
          //递归处理子路由
          routerSet(route.children)
        }
      })
    }
    routerSet(payload)
    state.routerList = payload
  }
}

export default {
  state,
  mutations
}
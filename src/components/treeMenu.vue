<template>
  <template v-for="(item, index) in props.menuData">
    <!--叶子节点：没有子菜单的菜单项-->
    <el-menu-item
      v-if="!item.children || item.children.length == 0"
      :index="`${props.index}-${item.meta.id}`"
      :key="index"
      @click="handleClick(item, `${props.index}-${item.meta.id}`)"
    >
      <!--动态图标组件：使用component :is实现图标动态渲染-->
      <el-icon size="20">
        <component :is="item.meta.icon"></component>
      </el-icon>
      <span>{{ item.meta.name }}</span>
    </el-menu-item>
    <!--父节点：有子菜单的菜单项-->
    <el-sub-menu
      v-else
      :index="`${props.index}-${item.meta.id}`"
      :key="index + 1"
    >
      <template #title>
        <el-icon size="20">
          <component :is="item.meta.icon"></component>
        </el-icon>
        <!-- 这里必须要用span包裹，要不然有bug -->
        <span>{{ item.meta.name }}</span>
      </template>
      <!--递归组件 - 无限层级菜单-->
      <!--组件自身调用自身，实现无限层级的菜单结构-->
      <!--支持任意深度的菜单嵌套，无需硬编码层级-->
      <tree-menu
        :index="`${props.index}-${item.meta.id}`"
        :menuData="item.children"
      />
    </el-sub-menu>
  </template>
</template>
<script setup>
import { useRouter } from "vue-router";
import { useStore } from "vuex";
const props = defineProps(["index", "menuData"]);
const store = useStore();
const router = useRouter();
/**
 * 菜单点击联动
 * 点击菜单时同时完成：
 * 1. 添加到标签页（addMenu）
 * 2. 更新激活状态（updateMenuActive）
 * 3. 路由跳转（router.push）
 * 实现菜单、标签页、路由的三者联动
 */
const handleClick = (item, active) => {
  store.commit("addMenu", item.meta);
  store.commit("updateMenuActive", active);

  router.push(item.meta.path);
};
</script>
<style lang="less" scoped>
// .el-menu-item {
//   min-width: 225px;
// }
</style>

<template>
  <div class="main-layout">
    <!-- 侧边栏 -->
    <aside class="sidebar">
      <div class="logo">
        <h2>Vue3 Route Tab</h2>
      </div>
      <el-menu
        :default-active="activeMenu"
        class="sidebar-menu"
        @select="handleMenuSelect"
      >
        <el-menu-item
          v-for="route in menuRoutes"
          :key="route.path"
          :index="route.path"
        >
          <el-icon>
            <component :is="route.meta.icon" />
          </el-icon>
          <span>{{ route.meta.title }}</span>
        </el-menu-item>
      </el-menu>
    </aside>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 路由标签栏 -->
      <RouteTab />

      <!-- 页面内容区 -->
      <div class="content-wrapper">
        <router-view v-slot="{ Component, route }">
          <transition name="page-fade" mode="out-in">
            <keep-alive :max="10">
              <component :is="Component" :key="route.path" v-if="route.meta.keepAlive !== false" />
            </keep-alive>
          </transition>
          <transition name="page-fade" mode="out-in">
            <component :is="Component" :key="route.path" v-if="route.meta.keepAlive === false" />
          </transition>
        </router-view>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useTabsStore } from '@/stores/tabs'
import { storeToRefs } from 'pinia'
import RouteTab from '@/components/RouteTab.vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const tabsStore = useTabsStore()
const { currentTab } = storeToRefs(tabsStore)

// 获取菜单路由（排除根路由）
const menuRoutes = computed(() => {
  return router.getRoutes().filter(r => r.path !== '/' && r.meta?.title)
})

// 当前激活的菜单
const activeMenu = computed(() => {
  return route.path
})

// 处理菜单选择
const handleMenuSelect = (path: string) => {
  router.push(path)
}

// 监听路由变化，添加标签
watch(
  () => route.path,
  (newPath) => {
    console.log(newPath)
    console.log(route)
    if (newPath !== '/' && newPath !== '/refresh') {
      tabsStore.addTab(route)
    }
  },
  { immediate: true }
)

// 监听当前标签变化，同步路由
watch(currentTab, (newPath) => {
  if (newPath && newPath !== route.path) {
    router.push(newPath)
  }
})

onMounted(() => {
  // 注册所有图标
  Object.keys(ElementPlusIconsVue).forEach(key => {
    // 图标已在组件中按需导入，这里不需要全局注册
  })
})
</script>

<style scoped lang="scss">
.main-layout {
  display: flex;
  width: 100%;
  height: 100%;
  background: #f5f7fa;
}

.sidebar {
  width: 220px;
  background: #304156;
  color: #fff;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;

  .logo {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #2b3a4a;
    color: #fff;
    font-size: 18px;
    font-weight: bold;
    border-bottom: 1px solid #1f2d3d;

    h2 {
      font-size: 16px;
      font-weight: 600;
    }
  }

  .sidebar-menu {
    flex: 1;
    border-right: none;
    background: #304156;

    :deep(.el-menu-item) {
      color: #bfcbd9;

      &:hover {
        background: #263445;
        color: #fff;
      }

      &.is-active {
        background: #409eff !important;
        color: #fff !important;
      }
    }
  }
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.content-wrapper {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f5f7fa;
  position: relative;
}
</style>

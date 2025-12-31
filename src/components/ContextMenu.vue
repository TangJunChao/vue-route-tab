<template>
  <teleport to="body">
    <div
      v-if="visible"
      class="context-menu"
      :style="{ left: position.x + 'px', top: position.y + 'px' }"
      @click.stop
    >
      <div
        v-for="item in menuItems"
        :key="item.type"
        class="menu-item"
        :class="{ 'is-disabled': item.disabled, 'has-divider': item.divider }"
        @click="handleMenuClick(item.type)"
      >
        <el-icon class="menu-icon">
          <component :is="item.icon" />
        </el-icon>
        <span class="menu-label">{{ item.label }}</span>
      </div>
    </div>
  </teleport>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTabsStore } from '@/stores/tabs'
import { storeToRefs } from 'pinia'
import { ContextMenuType, type ContextMenuItem } from '@/types/tab'
import {
  Refresh,
  Close,
  CircleClose,
  DArrowLeft,
  DArrowRight,
  Delete,
  Paperclip
} from '@element-plus/icons-vue'

interface Props {
  position: { x: number; y: number }
  targetTab: any
}

interface Emits {
  (e: 'close'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const router = useRouter()
const tabsStore = useTabsStore()
const { tabs, currentTab } = storeToRefs(tabsStore)

const visible = computed(() => props.targetTab !== null)

// 计算菜单项
const menuItems = computed((): ContextMenuItem[] => {
  if (!props.targetTab) return []

  const targetIndex = tabs.value.findIndex(tab => tab.path === props.targetTab.path)
  const hasLeft = targetIndex > 0
  const hasRight = targetIndex < tabs.value.length - 1
  const canClose = !props.targetTab.pinned

  return [
    {
      type: ContextMenuType.REFRESH,
      label: '刷新',
      icon: Refresh,
      disabled: false
    },
    {
      type: ContextMenuType.PIN,
      label: props.targetTab.pinned ? '取消固定' : '固定',
      icon: Paperclip,
      disabled: false,
      divider: true
    },
    {
      type: ContextMenuType.CLOSE,
      label: '关闭',
      icon: Close,
      disabled: !canClose
    },
    {
      type: ContextMenuType.CLOSE_OTHERS,
      label: '关闭其他',
      icon: CircleClose,
      disabled: tabs.value.length <= 1,
      divider: true
    },
    {
      type: ContextMenuType.CLOSE_LEFT,
      label: '关闭左侧',
      icon: DArrowLeft,
      disabled: !hasLeft
    },
    {
      type: ContextMenuType.CLOSE_RIGHT,
      label: '关闭右侧',
      icon: DArrowRight,
      disabled: !hasRight
    },
    {
      type: ContextMenuType.CLOSE_ALL,
      label: '关闭全部',
      icon: Delete,
      disabled: false,
      divider: true
    }
  ]
})

// 处理菜单点击
const handleMenuClick = (type: ContextMenuType) => {
  if (!props.targetTab) return

  const targetPath = props.targetTab.path

  switch (type) {
    case ContextMenuType.REFRESH:
      handleRefresh()
      break
    case ContextMenuType.CLOSE:
      if (!props.targetTab.pinned) {
        tabsStore.removeTab(targetPath)
      }
      break
    case ContextMenuType.CLOSE_OTHERS:
      tabsStore.removeOtherTabs(targetPath)
      break
    case ContextMenuType.CLOSE_LEFT:
      tabsStore.removeLeftTabs(targetPath)
      break
    case ContextMenuType.CLOSE_RIGHT:
      tabsStore.removeRightTabs(targetPath)
      break
    case ContextMenuType.CLOSE_ALL:
      tabsStore.removeAllTabs()
      break
    case ContextMenuType.PIN:
      tabsStore.togglePin(targetPath)
      break
  }

  emit('close')
}

// 刷新页面
const handleRefresh = () => {
  if (!props.targetTab) return

  // 通过路由跳转到当前页面来刷新
  router.replace({
    path: '/refresh',
    query: { redirect: props.targetTab.path }
  })

  setTimeout(() => {
    router.replace(props.targetTab.path)
  }, 0)
}

// 点击外部关闭菜单
const handleClickOutside = () => {
  emit('close')
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped lang="scss">
.context-menu {
  position: fixed;
  z-index: 9999;
  min-width: 150px;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 4px 0;
  user-select: none;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  font-size: 13px;
  color: #606266;
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(.is-disabled) {
    background: #ecf5ff;
    color: #409eff;
  }

  &.is-disabled {
    color: #c0c4cc;
    cursor: not-allowed;
  }

  &.has-divider {
    border-top: 1px solid #e4e7ed;
    margin-top: 4px;
    padding-top: 8px;
  }

  .menu-icon {
    margin-right: 8px;
    font-size: 16px;
  }

  .menu-label {
    flex: 1;
  }
}
</style>

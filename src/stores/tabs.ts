import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { RouteLocationNormalized } from 'vue-router'
import type { TabItem } from '@/types/tab'

export const useTabsStore = defineStore('tabs', () => {
  // 状态
  const tabs = ref<TabItem[]>([])
  const currentTab = ref<string>('')
  const contextMenuVisible = ref(false)
  const contextMenuPosition = ref({ x: 0, y: 0 })
  const contextMenuTarget = ref<TabItem | null>(null)

  // 计算属性
  const activeTab = computed(() => {
    return tabs.value.find(tab => tab.path === currentTab.value)
  })

  const pinnedTabs = computed(() => {
    return tabs.value.filter(tab => tab.pinned)
  })

  const unpinnedTabs = computed(() => {
    return tabs.value.filter(tab => !tab.pinned)
  })

  /**
   * 添加标签页
   */
  const addTab = (route: RouteLocationNormalized) => {
    const { path, meta, name, query } = route

    // 检查是否已存在
    const existingTab = tabs.value.find(tab => tab.path === path)
    if (existingTab) {
      // 如果已存在，更新为当前标签
      currentTab.value = path
      return
    }

    // 创建新标签
    const newTab: TabItem = {
      path,
      title: (meta?.title as string) || '未命名',
      name: name || path,
      query,
      pinned: false
    }

    tabs.value.push(newTab)
    currentTab.value = path
  }

  /**
   * 移除标签页
   */
  const removeTab = (targetPath: string) => {
    const targetIndex = tabs.value.findIndex(tab => tab.path === targetPath)
    if (targetIndex === -1) return

    const targetTab = tabs.value[targetIndex]

    // 如果是固定标签，不允许关闭
    if (targetTab.pinned) {
      return
    }

    // 如果关闭的是当前标签，需要切换到其他标签
    if (currentTab.value === targetPath) {
      const nextTab = tabs.value[targetIndex + 1] || tabs.value[targetIndex - 1]
      if (nextTab) {
        currentTab.value = nextTab.path
      }
    }

    // 移除标签
    tabs.value.splice(targetIndex, 1)
  }

  /**
   * 移除其他标签
   */
  const removeOtherTabs = (targetPath: string) => {
    const targetTab = tabs.value.find(tab => tab.path === targetPath)
    if (!targetTab) return

    // 保留当前标签和所有固定标签
    tabs.value = tabs.value.filter(tab =>
      tab.path === targetPath || tab.pinned
    )
    currentTab.value = targetPath
  }

  /**
   * 移除左侧标签
   */
  const removeLeftTabs = (targetPath: string) => {
    const targetIndex = tabs.value.findIndex(tab => tab.path === targetPath)
    if (targetIndex === -1) return

    // 保留目标标签及其右侧的所有标签（包括固定的）
    tabs.value = tabs.value.filter((tab, index) =>
      index >= targetIndex || tab.pinned
    )
  }

  /**
   * 移除右侧标签
   */
  const removeRightTabs = (targetPath: string) => {
    const targetIndex = tabs.value.findIndex(tab => tab.path === targetPath)
    if (targetIndex === -1) return

    // 保留目标标签及其左侧的所有标签
    tabs.value = tabs.value.filter((tab, index) =>
      index <= targetIndex || tab.pinned
    )
  }

  /**
   * 移除所有标签
   */
  const removeAllTabs = () => {
    // 保留固定标签
    tabs.value = tabs.value.filter(tab => tab.pinned)

    // 如果还有标签，激活第一个
    if (tabs.value.length > 0) {
      currentTab.value = tabs.value[0].path
    } else {
      currentTab.value = ''
    }
  }

  /**
   * 切换标签固定状态
   */
  const togglePin = (targetPath: string) => {
    const targetTab = tabs.value.find(tab => tab.path === targetPath)
    if (targetTab) {
      targetTab.pinned = !targetTab.pinned
    }
  }

  /**
   * 设置当前标签
   */
  const setCurrentTab = (path: string) => {
    currentTab.value = path
  }

  /**
   * 显示右键菜单
   */
  const showContextMenu = (tab: TabItem, x: number, y: number) => {
    contextMenuTarget.value = tab
    contextMenuPosition.value = { x, y }
    contextMenuVisible.value = true
  }

  /**
   * 隐藏右键菜单
   */
  const hideContextMenu = () => {
    contextMenuVisible.value = false
    contextMenuTarget.value = null
  }

  /**
   * 刷新当前标签页（通过重新加载组件实现）
   */
  const refreshTab = (targetPath: string) => {
    // 这个功能需要在组件层面实现，这里只是提供接口
    currentTab.value = ''
    setTimeout(() => {
      currentTab.value = targetPath
    }, 0)
  }

  /**
   * 拖拽标签排序
   */
  const sortTabs = (fromPath: string, toPath: string) => {
    const fromIndex = tabs.value.findIndex(tab => tab.path === fromPath)
    const toIndex = tabs.value.findIndex(tab => tab.path === toPath)

    if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) {
      return
    }

    const fromTab = tabs.value[fromIndex]
    const toTab = tabs.value[toIndex]

    // 固定标签只能在固定标签区域内排序
    // 非固定标签只能在非固定标签区域内排序
    if (fromTab.pinned !== toTab.pinned) {
      return
    }

    // 移动标签
    tabs.value.splice(fromIndex, 1)
    tabs.value.splice(toIndex, 0, fromTab)
  }

  return {
    // 状态
    tabs,
    currentTab,
    contextMenuVisible,
    contextMenuPosition,
    contextMenuTarget,

    // 计算属性
    activeTab,
    pinnedTabs,
    unpinnedTabs,

    // 方法
    addTab,
    removeTab,
    removeOtherTabs,
    removeLeftTabs,
    removeRightTabs,
    removeAllTabs,
    togglePin,
    setCurrentTab,
    showContextMenu,
    hideContextMenu,
    refreshTab,
    sortTabs
  }
})

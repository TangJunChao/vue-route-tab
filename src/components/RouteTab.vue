<template>
  <div class="route-tab-container">
    <div class="tabs-wrapper" ref="tabsWrapperRef">
      <!-- 左右滚动按钮 -->
      <div class="scroll-button scroll-left" @click="scrollLeftHandler" v-show="showScrollButtons">
        <el-icon><ArrowLeft /></el-icon>
      </div>

      <!-- 标签页列表 -->
      <div class="tabs-content" ref="tabsContentRef" @wheel.prevent="handleWheel">
        <div class="tabs-scroll" ref="tabsScrollRef" :style="{ transform: `translateX(${scrollLeft}px)` }">
          <div
            v-for="(tab, index) in sortedTabs"
            :key="tab.path"
            class="tab-item"
            :class="{
              'is-active': tab.path === currentTab,
              'is-pinned': tab.pinned,
              'is-dragging': tab.isDragging,
              'is-drag-over': tab.dragOverIndex === index
            }"
            draggable="true"
            @click="handleTabClick(tab)"
            @contextmenu.prevent="handleContextMenu($event, tab)"
            @dragstart="handleDragStart($event, tab)"
            @dragend="handleDragEnd(tab)"
            @dragover.prevent="handleDragOver($event, tab, index)"
            @dragleave="handleDragLeave(tab)"
            @drop="handleDrop($event, tab)"
          >
            <el-icon v-if="tab.pinned" class="pin-icon">
              <Paperclip />
            </el-icon>
            <span class="tab-title">{{ tab.title }}</span>
            <el-icon
              class="close-icon"
              :class="{ 'close-icon-hover': tab.path === currentTab }"
              @click.stop="handleClose(tab)"
            >
              <Close />
            </el-icon>
          </div>
        </div>
      </div>

      <div class="scroll-button scroll-right" @click="scrollRightHandler" v-show="showScrollButtons">
        <el-icon><ArrowRight /></el-icon>
      </div>
    </div>

    <!-- 右键菜单 -->
    <ContextMenu
      v-if="contextMenuVisible"
      :position="contextMenuPosition"
      :target-tab="contextMenuTarget"
      @close="hideContextMenu"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTabsStore } from '@/stores/tabs'
import { storeToRefs } from 'pinia'
import type { TabItem } from '@/types/tab'
import { ArrowLeft, ArrowRight, Close, Paperclip } from '@element-plus/icons-vue'
import ContextMenu from './ContextMenu.vue'

const router = useRouter()
const tabsStore = useTabsStore()
const {
  tabs,
  currentTab,
  contextMenuVisible,
  contextMenuPosition,
  contextMenuTarget
} = storeToRefs(tabsStore)

const {
  setCurrentTab,
  removeTab,
  showContextMenu,
  hideContextMenu,
  sortTabs
} = tabsStore

// Refs
const tabsWrapperRef = ref<HTMLElement>()
const tabsContentRef = ref<HTMLElement>()
const tabsScrollRef = ref<HTMLElement>()

// 滚动相关
const scrollLeft = ref(0)
const showScrollButtons = ref(false)

// 排序后的标签（固定标签在前）
const sortedTabs = computed(() => {
  const pinned = tabs.value.filter(tab => tab.pinned)
  const unpinned = tabs.value.filter(tab => !tab.pinned)
  return [...pinned, ...unpinned]
})

// 检查是否需要显示滚动按钮
const checkOverflow = () => {
  if (!tabsContentRef.value || !tabsScrollRef.value) return

  const contentWidth = tabsContentRef.value.clientWidth
  const scrollWidth = tabsScrollRef.value.scrollWidth
  showScrollButtons.value = scrollWidth > contentWidth
}

// 滚动到指定标签
const scrollToTab = (tabPath: string) => {
  nextTick(() => {
    if (!tabsContentRef.value || !tabsScrollRef.value) return

    const tabElements = tabsScrollRef.value.querySelectorAll('.tab-item')
    const targetElement = Array.from(tabElements).find((el, index) => {
      return sortedTabs.value[index]?.path === tabPath
    })

    if (!targetElement) return

    const contentWidth = tabsContentRef.value.clientWidth
    const tabLeft = (targetElement as HTMLElement).offsetLeft
    const tabWidth = (targetElement as HTMLElement).offsetWidth

    // 计算目标滚动位置
    let targetScroll = tabLeft - (contentWidth - tabWidth) / 2

    // 限制滚动范围
    const maxScroll = tabsScrollRef.value.scrollWidth - contentWidth
    targetScroll = Math.max(0, Math.min(targetScroll, maxScroll))

    scrollLeft.value = -targetScroll
  })
}

// 向左滚动
const scrollLeftHandler = () => {
  const scrollAmount = 200
  scrollLeft.value = Math.min(0, scrollLeft.value + scrollAmount)
}

// 向右滚动
const scrollRightHandler = () => {
  if (!tabsContentRef.value || !tabsScrollRef.value) return

  const scrollAmount = 200
  const maxScroll = -(tabsScrollRef.value.scrollWidth - tabsContentRef.value.clientWidth)
  scrollLeft.value = Math.max(maxScroll, scrollLeft.value - scrollAmount)
}

// 鼠标滚轮滚动
const handleWheel = (event: WheelEvent) => {
  if (!showScrollButtons.value) return

  const scrollAmount = 50
  if (event.deltaY > 0) {
    scrollRightHandler()
  } else {
    scrollLeftHandler()
  }
}

// 点击标签
const handleTabClick = (tab: TabItem) => {
  setCurrentTab(tab.path)
  router.push(tab.path)
  scrollToTab(tab.path)
}

// 关闭标签
const handleClose = (tab: TabItem) => {
  const currentIndex = sortedTabs.value.findIndex(t => t.path === tab.path)
  removeTab(tab.path)

  // 如果关闭的是当前标签，滚动到新激活的标签
  if (tab.path === currentTab.value && sortedTabs.value.length > 0) {
    const newIndex = Math.min(currentIndex, sortedTabs.value.length - 1)
    nextTick(() => {
      scrollToTab(sortedTabs.value[newIndex].path)
    })
  }
}

// 右键菜单
const handleContextMenu = (event: MouseEvent, tab: TabItem) => {
  showContextMenu(tab, event.clientX, event.clientY)
}

// 拖拽相关
const draggedTab = ref<TabItem | null>(null)

// 开始拖拽
const handleDragStart = (event: DragEvent, tab: TabItem) => {
  draggedTab.value = tab
  tab.isDragging = true
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', tab.path)
  }
}

// 拖拽结束
const handleDragEnd = (tab: TabItem) => {
  tab.isDragging = false
  draggedTab.value = null
  // 清除所有拖拽状态
  tabs.value.forEach(t => {
    t.dragOverIndex = undefined
  })
}

// 拖拽经过
const handleDragOver = (event: DragEvent, tab: TabItem, index: number) => {
  event.preventDefault()
  if (!draggedTab.value || draggedTab.value.path === tab.path) {
    return
  }

  // 固定标签不能拖到非固定区域，反之亦然
  if (draggedTab.value.pinned !== tab.pinned) {
    return
  }

  tab.dragOverIndex = index
}

// 拖拽离开
const handleDragLeave = (tab: TabItem) => {
  tab.dragOverIndex = undefined
}

// 放置
const handleDrop = (event: DragEvent, targetTab: TabItem) => {
  event.preventDefault()
  if (!draggedTab.value || draggedTab.value.path === targetTab.path) {
    return
  }

  // 执行排序
  sortTabs(draggedTab.value.path, targetTab.path)

  // 清除拖拽状态
  targetTab.dragOverIndex = undefined
  draggedTab.value = null
}

// 监听当前标签变化，自动滚动
watch(currentTab, (newPath) => {
  if (newPath) {
    scrollToTab(newPath)
  }
})

// 监听标签数量变化
watch(() => tabs.value.length, () => {
  nextTick(() => {
    checkOverflow()
  })
})

// 监听窗口大小变化
const handleResize = () => {
  checkOverflow()
  if (currentTab.value) {
    scrollToTab(currentTab.value)
  }
}

onMounted(() => {
  nextTick(() => {
    checkOverflow()
    if (currentTab.value) {
      scrollToTab(currentTab.value)
    }
  })
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped lang="scss">
.route-tab-container {
  position: relative;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  user-select: none;
}

.tabs-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 40px;
}

.tabs-content {
  flex: 1;
  overflow: hidden;
  position: relative;
}

.tabs-scroll {
  display: flex;
  transition: transform 0.3s ease;
  white-space: nowrap;
}

.tab-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 12px;
  margin-right: 4px;
  font-size: 13px;
  color: #606266;
  background: #f5f7fa;
  border: 1px solid #e4e7ed;
  border-radius: 3px;
  cursor: move;
  transition: all 0.2s;
  white-space: nowrap;

  &:hover {
    background: #ecf5ff;
    color: #409eff;

    .close-icon {
      opacity: 1;
    }
  }

  &.is-active {
    background: #409eff;
    color: #fff;
    border-color: #409eff;

    .close-icon {
      opacity: 1;
    }
  }

  // 拖拽中的样式
  &.is-dragging {
    opacity: 0.5;
    cursor: move;
  }

  // 拖拽悬停时的样式
  &.is-drag-over {
    border-left: 3px solid #409eff;
    padding-left: 9px;
  }

  &.is-pinned {
    .pin-icon {
      color: #409eff;
    }

    &.is-active {
      .pin-icon {
        color: #fff;
      }
    }
  }

  .pin-icon {
    margin-right: 4px;
    font-size: 12px;
  }

  .tab-title {
    flex: 1;
    max-width: 150px;
    overflow: hidden;
    text-overflow: ellipsis;
    pointer-events: none; // 防止拖拽时选中文本
  }

  .close-icon {
    margin-left: 6px;
    font-size: 12px;
    opacity: 0;
    transition: opacity 0.2s;
    cursor: pointer;

    &:hover {
      transform: scale(1.2);
    }
  }

  &.is-active .close-icon {
    opacity: 1;
  }
}

.scroll-button {
  position: absolute;
  top: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border: 1px solid #e4e7ed;
  cursor: pointer;
  z-index: 10;
  transition: all 0.2s;

  &:hover {
    background: #f5f7fa;
    color: #409eff;
  }

  &.scroll-left {
    left: 0;
    border-top-right-radius: 3px;
    border-bottom-right-radius: 3px;
  }

  &.scroll-right {
    right: 0;
    border-top-left-radius: 3px;
    border-bottom-left-radius: 3px;
  }
}
</style>

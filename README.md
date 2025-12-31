# Vue3 路由选项卡系统

一个功能完整、代码优雅的 Vue3 多标签页管理系统，基于最新 Vue3 生态技术栈构建。

[![Vue 3](https://img.shields.io/badge/Vue-3.4.21-brightgreen)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4.2-blue)](https://www.typescriptlang.org/)
[![Pinia](https://img.shields.io/badge/Pinia-2.1.7-yellow)](https://pinia.vuejs.org/)
[![Element Plus](https://img.shields.io/badge/Element_Plus-2.7.0-409EFF)](https://element-plus.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

## ✨ 功能特性

### 核心功能
- ✅ **动态标签管理** - 自动添加、关闭、切换标签页
- ✅ **拖拽排序** - 鼠标拖拽重新排列标签顺序
- ✅ **右键菜单** - 7种菜单操作（刷新、关闭、批量关闭等）
- ✅ **固定标签** - 固定重要标签，防止误关闭
- ✅ **页面缓存** - keep-alive 缓存，保持页面状态
- ✅ **标签滚动** - 鼠标滚轮 + 按钮横向滚动

### 用户体验
- ✅ **流畅动画** - 页面切换、标签操作平滑过渡
- ✅ **视觉反馈** - 拖拽、悬停等状态清晰提示
- ✅ **响应式设计** - 自适应不同屏幕尺寸
- ✅ **智能限制** - 固定/普通标签区域隔离

### 开发体验
- ✅ **TypeScript** - 100% 类型覆盖，完整类型定义
- ✅ **Composition API** - 使用最新的 Vue3 语法
- ✅ **模块化设计** - 组件可复用，代码结构清晰
- ✅ **最佳实践** - 遵循 Vue3 官方推荐

## 📸 功能截图

### 标签管理
```
[📌仪表盘] [📌用户管理] | [产品列表] [订单管理] [系统设置]
    ↑ 拖拽可重新排序
```

### 右键菜单
```
┌─────────────────┐
│ 🔄 刷新         │
│ 📎 固定         │
│ ────────────    │
│ ❌ 关闭         │
│ ❌ 关闭其他     │
│ ◀ 关闭左侧     │
│ ▶ 关闭右侧     │
│ 🗑️ 关闭全部    │
└─────────────────┘
```

### 拖拽效果
```
拖拽中: [产品列表] (半透明)
悬停时: |[订单管理] (左侧蓝色边框)
```

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
```

## 📁 项目结构

```
src/
├── components/              # 核心组件
│   ├── RouteTab.vue        # 标签栏组件（拖拽、滚动）
│   └── ContextMenu.vue     # 右键菜单组件
├── layouts/                # 布局组件
│   └── MainLayout.vue      # 主布局（侧边栏+内容区）
├── views/                  # 页面组件
│   ├── Dashboard.vue       # 仪表盘
│   ├── Users.vue           # 用户管理
│   ├── Products.vue        # 产品列表
│   ├── Orders.vue          # 订单管理
│   ├── Settings.vue        # 系统设置
│   ├── Analytics.vue       # 数据分析
│   └── Messages.vue        # 消息中心
├── stores/                 # Pinia 状态管理
│   └── tabs.ts             # 标签页状态管理
├── router/                 # 路由配置
│   └── index.ts            # 路由定义和懒加载
├── types/                  # TypeScript 类型
│   └── tab.ts              # 标签相关类型定义
├── styles/                 # 样式文件
│   └── index.scss          # 全局样式和动画
├── App.vue                 # 根组件
└── main.ts                 # 应用入口
```

## 🎯 核心功能详解

### 1. 标签页管理

#### 自动添加标签
访问路由时自动创建标签页：

```typescript
// 在 MainLayout.vue 中监听路由变化
watch(() => route.path, (newPath) => {
  if (newPath !== '/') {
    tabsStore.addTab(route)
  }
})
```

#### 标签操作
```typescript
import { useTabsStore } from '@/stores/tabs'

const tabsStore = useTabsStore()

// 添加标签
tabsStore.addTab(route)

// 移除标签
tabsStore.removeTab('/path')

// 固定/取消固定
tabsStore.togglePin('/path')

// 关闭其他标签
tabsStore.removeOtherTabs('/path')

// 关闭左侧/右侧
tabsStore.removeLeftTabs('/path')
tabsStore.removeRightTabs('/path')

// 关闭全部
tabsStore.removeAllTabs()

// 拖拽排序
tabsStore.sortTabs('/from-path', '/to-path')
```

### 2. 拖拽排序

#### 功能说明
- **拖拽** - 鼠标按住标签即可拖动
- **视觉反馈** - 拖拽时标签半透明，目标位置显示蓝色边框
- **智能限制** - 固定标签只能在固定区域内排序

#### 使用方法
```
初始: [仪表盘] [用户] [产品] [订单]
操作: 拖拽 [订单] 到 [用户] 位置
结果: [仪表盘] [订单] [用户] [产品]
```

#### 规则说明
```
固定标签区        普通标签区
[📌仪表盘] [📌用户]  |  [产品] [订单]
    ↑                    ↑
只能在固定内移动      只能在普通内移动
```

### 3. 右键菜单

#### 菜单选项
| 操作 | 说明 | 快捷键 |
|------|------|--------|
| 🔄 刷新 | 重新加载当前页面 | - |
| 📎 固定 | 固定/取消固定标签 | - |
| ❌ 关闭 | 关闭当前标签 | - |
| ❌ 关闭其他 | 保留当前和固定标签 | - |
| ◀ 关闭左侧 | 关闭左侧所有标签 | - |
| ▶ 关闭右侧 | 关闭右侧所有标签 | - |
| 🗑️ 关闭全部 | 清空所有非固定标签 | - |

#### 智能禁用
- 固定标签的"关闭"选项自动禁用
- 无标签时"关闭左侧/右侧"自动禁用
- 只有一个标签时"关闭其他"自动禁用

### 4. 页面缓存

#### Keep-Alive 配置
```vue
<router-view v-slot="{ Component, route }">
  <keep-alive :max="10">
    <component
      :is="Component"
      :key="route.path"
      v-if="route.meta.keepAlive !== false"
    />
  </keep-alive>
</router-view>
```

#### 禁用缓存
在路由配置中设置：
```typescript
{
  path: '/no-cache',
  component: NoCacheView,
  meta: {
    title: '不缓存页面',
    keepAlive: false  // 禁用缓存
  }
}
```

### 5. 标签滚动

#### 滚动方式
- **鼠标滚轮** - 在标签栏上滚动横向滚动
- **按钮滚动** - 点击左右箭头按钮
- **自动滚动** - 切换标签自动滚动到可见区域

#### 滚动样式
```scss
.scroll-button {
  width: 40px;
  height: 40px;
  // 左右箭头按钮
}
```

## 💡 添加新页面

### 步骤 1: 创建页面组件

在 `src/views/` 目录下创建新文件，例如 `Profile.vue`:

```vue
<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <span>个人中心</span>
      </template>
      <p>这是个人中心页面</p>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  console.log('Profile page mounted')
})
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}
</style>
```

### 步骤 2: 添加路由配置

在 `src/router/index.ts` 中添加路由：

```typescript
{
  path: '/profile',
  name: 'Profile',
  component: () => import('@/views/Profile.vue'),
  meta: {
    title: '个人中心',      // 标签标题
    icon: 'User',          // 菜单图标
    keepAlive: true        // 是否缓存（可选）
  }
}
```

### 完成！

刷新页面，左侧菜单会自动显示新页面，点击即可打开标签。

## 🎨 自定义配置

### 修改缓存数量

编辑 `src/layouts/MainLayout.vue`:

```vue
<keep-alive :max="10">  <!-- 修改这个数字 -->
```

### 修改标签样式

编辑 `src/components/RouteTab.vue`:

```scss
.tab-item {
  height: 32px;          // 标签高度
  padding: 0 12px;       // 内边距
  font-size: 13px;       // 字体大小
  background: #f5f7fa;   // 背景色
  border-radius: 3px;    // 圆角

  &.is-active {
    background: #409eff;  // 激活色
    color: #fff;
  }
}
```

### 修改拖拽样式

```scss
// 拖拽时的透明度
.tab-item.is-dragging {
  opacity: 0.5;  // 修改这个值
}

// 拖拽悬停边框
.tab-item.is-drag-over {
  border-left: 3px solid #409eff;  // 修改宽度和颜色
  padding-left: 9px;
}
```

### 修改主题色

编辑 `src/styles/index.scss`:

```scss
:root {
  --el-color-primary: #409eff;  // 主色调
  --el-color-success: #67c23a;  // 成功色
  --el-color-warning: #e6a23c;  // 警告色
  --el-color-danger: #f56c6c;   // 危险色
}
```

## 🔧 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| [Vue 3](https://vuejs.org/) | 3.4.21 | 渐进式框架，Composition API |
| [TypeScript](https://www.typescriptlang.org/) | 5.4.2 | JavaScript 超集，类型安全 |
| [Pinia](https://pinia.vuejs.org/) | 2.1.7 | Vue 官方状态管理库 |
| [Vue Router 4](https://router.vuejs.org/) | 4.3.0 | Vue 官方路由管理器 |
| [Element Plus](https://element-plus.org/) | 2.7.0 | Vue 3 UI 组件库 |
| [Vite](https://vitejs.dev/) | 5.1.6 | 下一代前端构建工具 |

## 📊 项目统计

```
总文件数:    26 个
源代码文件:  14 个
代码行数:    ~2700 行
组件数量:    10 个
页面数量:    7 个
TypeScript:  100% 覆盖
```

## 🎯 核心代码

### Store 状态管理

```typescript
// src/stores/tabs.ts
export const useTabsStore = defineStore('tabs', () => {
  const tabs = ref<TabItem[]>([])
  const currentTab = ref<string>('')

  // 核心方法
  const addTab = (route: RouteLocationNormalized) => { /* ... */ }
  const removeTab = (targetPath: string) => { /* ... */ }
  const sortTabs = (fromPath: string, toPath: string) => { /* ... */ }
  // ... 更多方法

  return { tabs, currentTab, addTab, removeTab, sortTabs }
})
```

### 类型定义

```typescript
// src/types/tab.ts
export interface TabItem {
  path: string
  title: string
  name: string | symbol
  query?: Record<string, any>
  pinned?: boolean
  isDragging?: boolean
  dragOverIndex?: number
}
```

## 🌐 浏览器支持

| Chrome | Firefox | Safari | Edge |
|--------|---------|--------|------|
| ✅ 最新版 | ✅ 最新版 | ✅ 最新版 | ✅ 最新版 |

## 📝 开发建议

### 命名规范
- **组件**: PascalCase (MyComponent.vue)
- **文件夹**: kebab-case (my-folder/)
- **变量**: camelCase (myVariable)

### 导入顺序
```typescript
// 1. Vue 相关
import { ref, computed } from 'vue'

// 2. 第三方库
import { useRouter } from 'vue-router'

// 3. 本地模块
import { useTabsStore } from '@/stores/tabs'
```

### 组件结构
```vue
<template>
  <!-- 模板 -->
</template>

<script setup lang="ts">
// 1. 导入
// 2. Props/Emits
// 3. 响应式数据
// 4. 计算属性
// 5. 方法
// 6. 生命周期
</script>

<style scoped lang="scss">
// 样式
</style>
```

## 🐛 常见问题

**Q: 标签页没有缓存？**
```typescript
// 检查路由配置
meta: {
  keepAlive: true  // 确保不是 false
}
```

**Q: 拖拽不生效？**
```scss
// 确保标签可拖拽
.tab-item {
  cursor: move;  // 检查光标样式
}
```

**Q: 样式没有生效？**
```bash
# 确保安装了 sass
npm install -D sass-embedded
```

**Q: 图标不显示？**
```typescript
// 确保图标名称正确
import { Paperclip, Close } from '@element-plus/icons-vue'
```

## 📄 License

MIT License

## 🙏 致谢

感谢使用 Vue3 路由选项卡系统！

如有问题或建议，欢迎提出 Issue。

---

**立即开始使用: `npm run dev`** 🚀

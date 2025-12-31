/**
 * 标签页接口
 */
export interface TabItem {
  /** 路由路径 */
  path: string
  /** 标签标题 */
  title: string
  /** 路由名称 */
  name: string | symbol
  /** 查询参数 */
  query?: Record<string, any>
  /** 是否固定 */
  pinned?: boolean
  /** 是否已关闭（用于动画） */
  isClosing?: boolean
  /** 是否正在拖拽 */
  isDragging?: boolean
  /** 拖拽占位位置（-1 表示未拖拽） */
  dragOverIndex?: number
}

/**
 * 右键菜单类型
 */
export enum ContextMenuType {
  /** 刷新 */
  REFRESH = 'refresh',
  /** 关闭 */
  CLOSE = 'close',
  /** 关闭其他 */
  CLOSE_OTHERS = 'closeOthers',
  /** 关闭左侧 */
  CLOSE_LEFT = 'closeLeft',
  /** 关闭右侧 */
  CLOSE_RIGHT = 'closeRight',
  /** 关闭全部 */
  CLOSE_ALL = 'closeAll',
  /** 固定/取消固定 */
  PIN = 'pin'
}

/**
 * 右键菜单项接口
 */
export interface ContextMenuItem {
  type: ContextMenuType
  label: string
  icon: string
  disabled?: boolean
  divider?: boolean
}

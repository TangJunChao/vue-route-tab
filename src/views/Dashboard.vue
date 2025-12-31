<template>
  <div class="page-container">
    <el-card class="welcome-card">
      <template #header>
        <div class="card-header">
          <span>欢迎使用 Vue3 路由选项卡系统</span>
        </div>
      </template>
      <div class="dashboard-content">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-statistic title="总访问量" :value="268600" />
          </el-col>
          <el-col :span="8">
            <el-statistic title="活跃用户" :value="12860" />
          </el-col>
          <el-col :span="8">
            <el-statistic title="今日订单" :value="856" />
          </el-col>
        </el-row>

        <el-divider />

        <el-alert
          title="功能特性"
          type="success"
          :closable="false"
          show-icon
        >
          <ul class="feature-list">
            <li>✓ 动态添加/关闭标签页</li>
            <li>✓ 右键菜单操作（刷新、关闭、关闭其他等）</li>
            <li>✓ 页面缓存（keep-alive）</li>
            <li>✓ 标签页滚动</li>
            <li>✓ 固定标签页</li>
            <li>✓ TypeScript 完整类型支持</li>
          </ul>
        </el-alert>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  console.log('Dashboard mounted at:', new Date().toLocaleTimeString())
})
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}

.welcome-card {
  .card-header {
    font-size: 18px;
    font-weight: bold;
  }

  .dashboard-content {
    .feature-list {
      margin-top: 10px;
      padding-left: 20px;

      li {
        margin: 8px 0;
        font-size: 14px;
      }
    }
  }
}
</style>

<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <span>系统设置</span>
      </template>

      <el-form :model="settings" label-width="120px">
        <el-form-item label="系统名称">
          <el-input v-model="settings.systemName" />
        </el-form-item>

        <el-form-item label="主题颜色">
          <el-radio-group v-model="settings.theme">
            <el-radio label="light">浅色</el-radio>
            <el-radio label="dark">深色</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="语言">
          <el-select v-model="settings.language" placeholder="请选择">
            <el-option label="简体中文" value="zh-CN" />
            <el-option label="English" value="en-US" />
          </el-select>
        </el-form-item>

        <el-form-item label="启用通知">
          <el-switch v-model="settings.notifications" />
        </el-form-item>

        <el-form-item label="每页显示">
          <el-input-number v-model="settings.pageSize" :min="10" :max="100" />
        </el-form-item>

        <el-form-item>
          <el-button type="primary">保存设置</el-button>
          <el-button>重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Settings {
  systemName: string
  theme: string
  language: string
  notifications: boolean
  pageSize: number
}

const settings = ref<Settings>({
  systemName: 'Vue3 路由选项卡系统',
  theme: 'light',
  language: 'zh-CN',
  notifications: true,
  pageSize: 20
})

onMounted(() => {
  console.log('Settings page mounted at:', new Date().toLocaleTimeString())
})
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}
</style>

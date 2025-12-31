<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <span>消息中心</span>
      </template>

      <el-tabs v-model="activeTab">
        <el-tab-pane label="全部消息" name="all">
          <el-table :data="allMessages" style="width: 100%">
            <el-table-column type="selection" width="55" />
            <el-table-column prop="title" label="标题" />
            <el-table-column prop="sender" label="发送者" width="150" />
            <el-table-column prop="time" label="时间" width="180" />
            <el-table-column label="操作" width="100">
              <template #default>
                <el-button type="primary" link>查看</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="未读消息" name="unread">
          <el-table :data="unreadMessages" style="width: 100%">
            <el-table-column type="selection" width="55" />
            <el-table-column prop="title" label="标题" />
            <el-table-column prop="sender" label="发送者" width="150" />
            <el-table-column prop="time" label="时间" width="180" />
            <el-table-column label="操作" width="100">
              <template #default>
                <el-button type="primary" link>查看</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Message {
  id: number
  title: string
  sender: string
  time: string
  read: boolean
}

const activeTab = ref('all')
const allMessages = ref<Message[]>([
  { id: 1, title: '系统更新通知', sender: '系统管理员', time: '2024-01-15 10:30', read: false },
  { id: 2, title: '新订单提醒', sender: '订单系统', time: '2024-01-15 09:15', read: true },
  { id: 3, title: '用户反馈', sender: '客服中心', time: '2024-01-14 16:45', read: true }
])

const unreadMessages = ref<Message[]>([
  { id: 1, title: '系统更新通知', sender: '系统管理员', time: '2024-01-15 10:30', read: false }
])

onMounted(() => {
  console.log('Messages page mounted at:', new Date().toLocaleTimeString())
})
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}
</style>

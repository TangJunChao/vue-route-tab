<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <span>订单管理</span>
      </template>

      <el-timeline>
        <el-timeline-item
          v-for="order in orders"
          :key="order.id"
          :timestamp="order.date"
          placement="top"
        >
          <el-card>
            <h4>{{ order.title }}</h4>
            <p>订单号: {{ order.id }}</p>
            <p>金额: ¥{{ order.amount }}</p>
            <el-tag :type="order.status === '已完成' ? 'success' : 'warning'">
              {{ order.status }}
            </el-tag>
          </el-card>
        </el-timeline-item>
      </el-timeline>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Order {
  id: string
  title: string
  amount: number
  date: string
  status: string
}

const orders = ref<Order[]>([
  { id: 'ORD001', title: '电子产品采购', amount: 5999, date: '2024-01-15', status: '已完成' },
  { id: 'ORD002', title: '办公用品采购', amount: 299, date: '2024-01-14', status: '处理中' },
  { id: 'ORD003', title: '软件订阅服务', amount: 999, date: '2024-01-13', status: '已完成' }
])

onMounted(() => {
  console.log('Orders page mounted at:', new Date().toLocaleTimeString())
})
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}
</style>

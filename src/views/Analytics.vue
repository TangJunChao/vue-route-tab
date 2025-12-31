<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <span>数据分析</span>
      </template>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-card>
            <template #header>
              <span>访问趋势</span>
            </template>
            <div class="chart-placeholder">
              <el-icon :size="50"><DataAnalysis /></el-icon>
              <p>访问趋势图表区域</p>
            </div>
          </el-card>
        </el-col>

        <el-col :span="12">
          <el-card>
            <template #header>
              <span>用户分布</span>
            </template>
            <div class="chart-placeholder">
              <el-icon :size="50"><PieChart /></el-icon>
              <p>用户分布图表区域</p>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-row :gutter="20" style="margin-top: 20px">
        <el-col :span="24">
          <el-card>
            <template #header>
              <span>数据统计</span>
            </template>
            <el-table :data="statistics" border>
              <el-table-column prop="category" label="类别" />
              <el-table-column prop="value" label="数值" />
              <el-table-column prop="change" label="变化">
                <template #default="{ row }">
                  <span :style="{ color: row.change > 0 ? '#67c23a' : '#f56c6c' }">
                    {{ row.change > 0 ? '+' : '' }}{{ row.change }}%
                  </span>
                </template>
              </el-table-column>
            </el-table>
          </el-card>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { DataAnalysis, PieChart } from '@element-plus/icons-vue'

interface Statistic {
  category: string
  value: string
  change: number
}

const statistics = ref<Statistic[]>([
  { category: '页面浏览量', value: '128,456', change: 12.5 },
  { category: '独立访客', value: '45,678', change: 8.3 },
  { category: '平均停留时间', value: '3m 45s', change: -2.1 },
  { category: '跳出率', value: '32.5%', change: -5.7 }
])

onMounted(() => {
  console.log('Analytics page mounted at:', new Date().toLocaleTimeString())
})
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}

.chart-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: #909399;

  p {
    margin-top: 10px;
    font-size: 14px;
  }
}
</style>

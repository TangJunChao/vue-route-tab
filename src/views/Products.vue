<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <span>产品列表</span>
      </template>

      <el-row :gutter="20">
        <el-col :span="6" v-for="product in products" :key="product.id">
          <el-card :body-style="{ padding: '0px' }" class="product-card">
            <img :src="product.image" class="product-image" />
            <div style="padding: 14px">
              <span>{{ product.name }}</span>
              <div class="bottom">
                <span class="price">¥{{ product.price }}</span>
                <el-button type="primary" size="small">购买</el-button>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

const products = ref<Product[]>([
  { id: 1, name: '笔记本电脑', price: 5999, image: 'https://via.placeholder.com/300x200' },
  { id: 2, name: '无线鼠标', price: 99, image: 'https://via.placeholder.com/300x200' },
  { id: 3, name: '机械键盘', price: 399, image: 'https://via.placeholder.com/300x200' },
  { id: 4, name: '显示器', price: 1299, image: 'https://via.placeholder.com/300x200' }
])

onMounted(() => {
  console.log('Products page mounted at:', new Date().toLocaleTimeString())
})
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}

.product-card {
  margin-bottom: 20px;
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }

  .product-image {
    width: 100%;
    height: 200px;
    display: block;
    object-fit: cover;
  }

  .bottom {
    margin-top: 13px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .price {
      font-size: 18px;
      color: #f56c6c;
      font-weight: bold;
    }
  }
}
</style>

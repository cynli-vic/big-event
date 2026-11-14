<script setup>
// 在 Vue3 CompositionAPI
// 1. 获取路由对象 router
//   const router = useRouter()
// 2. 获取路由参数 route
//   const route = useRoute()
// import { useRouter, useRoute } from 'vue-router'
// const router = useRouter()
// const route = useRoute()
// const goList = () => {
//   console.log(router, route)
// }
import { useUserStore } from './stores'
const userStore = useUserStore()
</script>

<template>
  <div>
    <hr />
    <router-view></router-view>
    <hr />
    <hr />
    <hr />
    <el-button @click="$router.push('/home')">跳首页</el-button>
    <el-button @click="goList">掉列表页</el-button>
    <div>{{ userStore.token }}</div>
    <el-button @click="userStore.setToken('1234dfafp')">登陆</el-button>
    <el-button @click="userStore.removeToken">推出</el-button>
  </div>
</template>

<style scoped></style>

<script setup>
import { useUserStore } from '@/stores'
import { onMounted } from 'vue'
import { User, Crop, EditPen } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'

const userStore = useUserStore()
onMounted(() => {
  userStore.getUser()
})

const router = useRouter()
const handleCommand = async (key) => {
  if (key === 'logout') {
    // 如果是logout 就证明是推出操作
    // 推出操作
    await ElMessageBox.confirm('你确定要退出码', '温馨提示', {
      type: 'warning',
      confirmButtonText: '确认',
      cancelButtonText: '取消',
    })
    // 清除 本地数据
    userStore.removeToken()
    userStore.setUser({})
    router.push('/login')
  } else {
    router.push(`/user/${key}`)
  }
}
</script>
<template>
  <div>
    <el-container>
      <el-aside width="200px" class="nav">
        <div class="im"></div>
        <el-menu
          :default-active="$route.path"
          class="el-menu-vertical-demo"
          active-text-color="#ffd04b"
          background-color="#232323"
          text-color="#fff"
          router
        >
          <el-menu-item index="/article/channel">
            <el-icon><Reading /></el-icon>
            <span>文章分类</span>
          </el-menu-item>
          <el-menu-item index="/article/manage">
            <el-icon><Promotion /></el-icon>
            <span>文章管理</span>
          </el-menu-item>
          <el-sub-menu index="/user">
            <template #title>
              <el-icon><User /></el-icon>
              <span>个人中心</span>
            </template>
            <el-menu-item index="/user/profile">
              <el-icon><UserFilled /></el-icon>
              <span>基本资料</span>
            </el-menu-item>
            <el-menu-item index="/user/avatar">
              <el-icon><Crop /></el-icon>
              <span>更换头像</span>
            </el-menu-item>
            <el-menu-item index="/user/password">
              <el-icon><EditPen /></el-icon>
              <span>重置密码</span>
            </el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-aside>
      <el-container>
        <el-header class="top"
          ><div>
            黑马程序员：<span style="font-weight: 700">{{
              userStore.user.nickname || userStore.user.username
            }}</span>
          </div>
          <el-dropdown @command="handleCommand">
            <span class="el-dropdown-link">
              <el-avatar :size="50" :src="userStore.user.user_pic" />
              <el-icon class="el-icon--right">
                <arrow-down />
              </el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile" icon="User">基本资料</el-dropdown-item>
                <el-dropdown-item command="avatar" icon="Crop">更换头像</el-dropdown-item>
                <el-dropdown-item command="password" icon="EditPen">重置密码</el-dropdown-item>
                <el-dropdown-item command="logout" icon="SwitchButton">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown></el-header
        >
        <el-main><router-view></router-view></el-main>
        <el-footer style="text-align: center"> 大事件 ©2026 Created by cynli </el-footer>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped lang="scss">
.nav {
  background-color: #232323;
  height: 100vh;
  color: white;
  .im {
    width: 100%;
    height: 150px;
    background: url('@/assets/layout.png') center center no-repeat;
    background-size: 130px;
  }
}
.top {
  display: flex;
  justify-content: space-between;
  line-height: 50px;
  background-color: #fff;
  padding-top: 5px;
  .el-dropdown-link {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>

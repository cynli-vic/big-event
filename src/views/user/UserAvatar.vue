<script setup>
import { ref } from 'vue'
import { Plus, Upload } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores'
import { userUpdateAvatarService } from '@/api/user'
import { ElMessage } from 'element-plus'
// 基于store的数据初始化 imgUrl 的初始值
const userStore = useUserStore()
const imageUrl = ref(userStore.user.user_pic)
const uploadRef = ref(null)

const onSelectFile = (file) => {
  // 基于 FileReader 读取图片做预览 存的是base64格式
  const reader = new FileReader()
  reader.readAsDataURL(file.raw)
  reader.onload = () => {
    imageUrl.value = reader.result
  }
}

const onUpdateAvatar = async () => {
  // 调用接口上传图片
  await userUpdateAvatarService(imageUrl.value)
  // 重新渲染
  userStore.getUser()
  // 提示用户
  ElMessage.success('上传成功')
}
</script>

<template>
  <page-containel title="更换头像">
    <el-upload
      :auto-upload="false"
      class="avatar-uploader"
      :show-file-list="false"
      ref="uploadRef"
      :on-change="onSelectFile"
    >
      <img v-if="imageUrl" :src="imageUrl" class="avatar" />
      <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
    </el-upload>
    <br />
    <el-button
      @click="uploadRef.$el.querySelector('input').click()"
      type="primary"
      :icon="Plus"
      size="large"
      >选择图片</el-button
    >
    <el-button @click="onUpdateAvatar" type="success" :icon="Upload" size="large"
      >上传图像</el-button
    >
  </page-containel>
</template>

<style scoped lang="scss">
.avatar-uploader {
  /* 修复了 :deepO -> :deep() */
  :deep() {
    .avatar {
      width: 278px;
      height: 278px;
      display: block;
    }

    .el-upload {
      /* 修复了 1px dashed var(--el-border-color) 以及各种冒号 */
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }

    .el-upload:hover {
      /* 修复了 boRder-colOR 和 pRimary 这种大小写错误 */
      border-color: var(--el-color-primary);
    }

    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 278px;
      height: 278px;
      text-align: center;
    }
  }
}
</style>

<script setup>
import PageContainel from '@/components/PageContainel.vue'
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores'
import { userUpdateInforService } from '@/api/user'

// 只需使用初始值（无需响应式）
const {
  user: { username, id },
  getUser,
} = useUserStore()

const formRef = ref(null)
// 用户名称从pinia中获取
// 新名字和新邮箱手动键入然后提交
const form = reactive({
  username, // 登录名称，假设有值且禁用
  nickname: '',
  email: '',
  id,
})

const rules = {
  nickname: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    { pattern: /^\S{2,10}$/, message: '昵称必须是2-10位的非空字符串', trigger: 'blur' }, // 或者用正则 pattern: /^\S{2,10}$/
  ],
  email: [
    { required: true, message: '请输入用户邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
  ],
}

const submitForm = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid, fields) => {
    if (valid) {
      ElMessage.success('提交修改成功')
      console.log('提交的数据:', form)
      await userUpdateInforService(form)
      // 通知用户更新成功
      getUser()
      // 重新获取用户信息
      form.nickname = ''
      form.email = ''
    } else {
      console.log('校验失败', fields)
    }
  })
}
</script>

<template>
  <Page-containel title="基本资料">
    <!-- 表单部分 -->
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="登录名称" prop="username">
        <el-input v-model="form.username" disabled />
      </el-form-item>
      <el-form-item label="用户昵称" prop="nickname">
        <el-input v-model="form.nickname" placeholder="请输入用户昵称" />
      </el-form-item>
      <el-form-item label="用户邮箱" prop="email">
        <el-input v-model="form.email" placeholder="请输入用户邮箱" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm">提交修改</el-button>
      </el-form-item>
    </el-form>
  </Page-containel>
</template>

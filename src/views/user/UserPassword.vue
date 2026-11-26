<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { userUpdatePasswordService } from '@/api/user'
import { useUserStore } from '@/stores'
import { useRouter } from 'vue-router'

const formRef = ref(null)
const userStore = useUserStore()
const router = useRouter()
// 表单绑定字段
const pwdForm = ref({
  old_pwd: '',
  new_pwd: '',
  re_pwd: '',
})

// 基础校验规则（6-15位非空字符）
const validateBase = [
  { required: true, message: '该字段不能为空', trigger: 'blur' },
  { pattern: /^\S{6,15}$/, message: '必须是6-15位非空字符', trigger: 'blur' },
]

// 自定义校验逻辑
// 1. 校验新密码不能与原密码相同
const validateNewPwd = (rule, value, callback) => {
  if (value === pwdForm.value.old_pwd) {
    callback(new Error('新密码不能与原密码相同'))
  } else {
    callback()
  }
}

// 2. 校验确认密码必须与新密码一致
const validateRePwd = (rule, value, callback) => {
  if (value !== pwdForm.value.new_pwd) {
    callback(new Error('两次输入的新密码不一致'))
  } else {
    callback()
  }
}

// 完整校验规则对象
const rules = reactive({
  old_pwd: [...validateBase],
  new_pwd: [...validateBase, { validator: validateNewPwd, trigger: 'blur' }],
  re_pwd: [...validateBase, { validator: validateRePwd, trigger: 'blur' }],
})

// 提交表单
const submitForm = async () => {
  if (!formRef.value) return

  await formRef.value.validate((valid, fields) => {
    if (valid) {
      // 校验通过，执行修改密码请求
      userUpdatePasswordService(pwdForm.value)
      ElMessage.success('修改密码提交成功')
      // 修改密码重新登陆 清空 token 和 个人信息
      userStore.setToken('')
      userStore.setUser({})
      // 拦截到登录页
      router.push('/login')
    } else {
      console.log('校验失败:', fields)
    }
  })
}

// 重置表单
const resetForm = () => {
  if (!formRef.value) return
  formRef.value.resetFields()
}
</script>
<template>
  <page-containel title="重置密码">
    <div class="pwd-form-container">
      <el-form ref="formRef" :model="pwdForm" :rules="rules" label-width="100px" status-icon>
        <!-- 第一行：原密码 -->
        <el-form-item label="原密码" prop="old_pwd">
          <el-input
            v-model="pwdForm.old_pwd"
            type="password"
            placeholder="请输入原密码"
            show-password
          />
        </el-form-item>

        <!-- 第二行：新密码 -->
        <el-form-item label="新密码" prop="new_pwd">
          <el-input
            v-model="pwdForm.new_pwd"
            type="password"
            placeholder="请输入新密码"
            show-password
          />
        </el-form-item>

        <!-- 第三行：确认密码 -->
        <el-form-item label="确认密码" prop="re_pwd">
          <el-input
            v-model="pwdForm.re_pwd"
            type="password"
            placeholder="请再次输入新密码"
            show-password
          />
        </el-form-item>

        <!-- 第四行：按钮 -->
        <el-form-item>
          <el-button type="primary" @click="submitForm">修改密码</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </page-containel>
</template>

<style scoped lang="scss">
.pwd-form-container {
  width: 100%;
  max-width: 500px;
  padding: 20px;
}
</style>

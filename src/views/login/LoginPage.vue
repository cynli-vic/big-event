<script setup>
import { ref, watch } from 'vue'
import { User, Lock } from '@element-plus/icons-vue'
import { userRegisterService, userLoginService } from '@/api/user'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores'
import { useRouter } from 'vue-router'

const form = ref(null)
const isRegister = ref(false)
const checked1 = ref(false)
// 整个用于提交的form数据对象
const formModel = ref({
  username: '',
  password: '',
  repassword: '',
})
// 整个表单的校验规则
// 1. 非空校验 required: true   message消息提示  trigger触发时机 blur失焦触发 change改变触发
// 2. 长度校验 min max
// 3. 正则校验 pattern: 正则表达式  \S 非空字符
// 4. 自定义校验 => 自己写逻辑校验（校验函数—）
//    validator: (rule, value, callback)
//    rule 当前校验规则相关信息
//    value 娇艳的表单元素目前的表单值
//    callback 无论成功还是失败，都需要callback回调
//      - callback() 校验成功
//      - callback(new Error(错误信息)) 校验失败

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 5, max: 10, message: '用户名必须是5-10位字符', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { pattern: /^\S{6,15}$/, message: '密码必须是6-15位非空字符', trigger: 'blur' },
  ],
  repassword: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { pattern: /^\S{6,15}$/, message: '密码必须是6-15位非空字符', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        // 判断 value 和 当前 form 中收集的密码是否一致
        if (value != formModel.value.password) {
          callback(new Error('两次输入密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur',
    },
  ],
}
const register = async () => {
  // 注册前，先校验，校验成功 -> 请求 校验失败 -> 提示
  await form.value.validate()
  await userRegisterService(formModel.value)
  isRegister.value = false
  ElMessage.success('注册成功')
}

const userStore = useUserStore()
const router = useRouter()

const login = async () => {
  await form.value.validate()
  const res = await userLoginService(formModel.value)
  userStore.setToken(res.token)
  console.log(res)
  router.push('/')
  ElMessage.success('登陆成功')
}

// 切换时，重置表单内容
watch(isRegister, () => {
  formModel.value = {
    username: '',
    password: '',
    repassword: '',
  }
})
</script>
<template>
  <!--
  1. 结构相关
   el-row 表示一行 分成 24分 也就是24列
   el-col 表示列
    :span="12" 代表在一行中 占12份(50%)
    :span="6"  代表在一行中 占6份(25%)
    :offset="3" 代表一行中，左侧margin份数
    el-form 整个表单组件
    el-form-item 表单的一行（一个表单域）

  2. 校验相关
   el-form => :model="ruleForm" 绑定整个form的数据对象 { xxx, xxx, xxx }
   el-form => :rules="rules" 绑定整个rules规则对象 { xxx, xxx, xxx }
   表单元素 => v-model="ruleForm.xxx" 给表单元素绑定form的子属性
   el-form-item => prop配置生效的是那个校验规则
  -->
  <el-row>
    <el-col :span="12" class="bg"></el-col>
    <el-col :span="6" :offset="3" class="form">
      <!-- 注册 -->
      <el-form
        ref="form"
        size="large"
        v-if="isRegister"
        autocomplete="off"
        :model="formModel"
        :rules="rules"
      >
        <el-form-item>
          <h1>注册</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input
            v-model="formModel.username"
            class="responsive-input"
            placeholder="请输入用户名"
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="formModel.password"
            class="responsive-input"
            placeholder="请输入密码"
            type="password"
            :prefix-icon="Lock"
          />
        </el-form-item>
        <el-form-item prop="repassword">
          <el-input
            v-model="formModel.repassword"
            class="responsive-input"
            placeholder="请再次输入密码"
            type="password"
            :prefix-icon="Lock"
          />
        </el-form-item>
        <el-form-item>
          <el-button @click="register" type="primary" style="width: 100%">注册</el-button>
        </el-form-item>
        <el-form-item>
          <span class="cl" @click="isRegister = !isRegister">&larr; 返回</span>
        </el-form-item>
      </el-form>
      <!-- 登陆 -->
      <el-form ref="form" size="large" v-else autocomplete="off" :model="formModel" :rules="rules">
        <el-form-item><h1>登陆</h1></el-form-item>
        <el-form-item prop="username">
          <el-input
            v-model="formModel.username"
            class="responsive-input"
            placeholder="请输入用户名"
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="formModel.password"
            class="responsive-input"
            placeholder="请输入密码"
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item style="display: flex; justify-content: space-between">
          <div class="check">
            <el-checkbox v-model="checked1" label="记住我" size="large" />
            <span style="color: #409eff">忘记密码?</span>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button @click="login" type="primary" style="width: 100%">登陆</el-button>
        </el-form-item>
        <el-form-item>
          <span class="cl" @click="isRegister = !isRegister">注册 &rarr;</span>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<style scpoed lang="scss">
.bg {
  // 无论父元素是什么都沾满全屏
  height: 100vh;
  border-top-right-radius: 20px;
  border-bottom-right-radius: 20px;
  background:
    url('@/assets/loginImgTest.png') center no-repeat,
    url('@/assets/loginImg.jpg') no-repeat center/cover fixed;
}
.cl {
  cursor: pointer;
  color: rgb(141, 140, 140);
}
.cl:hover {
  color: rgb(180, 180, 180);
}
.form {
  margin-top: 200px;
}
.check {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
}
</style>

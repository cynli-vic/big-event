import axios from 'axios'
import { useUserStore } from '@/stores'
import { ElMessage } from 'element-plus'
import router from '@/router'

// 1. 创建 axios 实例
const instance = axios.create({
  // 基础地址：
  // 开发环境走本地代理（比如之前配的 /api），生产环境可能需要填完整域名
  baseURL: '/api',
  timeout: 10000, // 请求超时时间 (10秒)
})

// 2. 请求拦截器 (Request Interceptor)
instance.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么
    // 比如：如果有 token，就统一带上 token
    const userStore = useUserStore()
    if (userStore.token) {
      // 根据你们后端的接口要求，通常放在 headers 里
      config.headers.Authorization = userStore.token
    }
    return config
  },
  (error) => {
    // 对请求错误做些什么
    return Promise.reject(error)
  },
)

// 3. 响应拦截器 (Response Interceptor)
instance.interceptors.response.use(
  (response) => {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    const res = response.data

    // 假设后端约定 status 为 200 代表成功，其他代表失败 这里是code等于0表示成功
    if (res.code !== 0) {
      ElMessage.error(res.message || '服务异常')
      return Promise.reject(new Error(res.message || '服务异常'))
    }

    // 直接返回核心数据，这样业务代码里就不用每次写 res.data 了
    return res
  },
  (error) => {
    // 错误的默认情况
    // 错误的特殊情况 => 401 权限不足 || token过期 => 拦截到登陆
    if (error.response?.status == 401) {
      // token 无效或过期：清掉本地 token，回到登录页
      const userStore = useUserStore()
      userStore.removeToken()
      router.push('/login')
      return Promise.reject(error)
    }

    ElMessage.error(error.response?.data?.message || '服务异常')
    return Promise.reject(error)
  },
)

// 4. 导出实例
export default instance

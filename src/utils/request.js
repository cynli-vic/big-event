import axios from 'axios'
import { useUserStore } from '@/stores'
import { ElMessage } from 'element-plus'
import router from '@/router'

// 1. 动态获取 baseURL
// 如果是开发环境（npm run dev），走本地代理 '/api'
// 如果是生产环境（npm run build），读取 .env.production 里配置的真实域名
const baseURL = import.meta.env.DEV
  ? '/api'
  : import.meta.env.VITE_API_BASE_URL || 'http://big-event-vue-api-t.itheima.net'

// 2. 创建 axios 实例
const instance = axios.create({
  baseURL: baseURL, // 👈 使用上面定义的变量
  timeout: 10000,
})

// 3. 请求拦截器
instance.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = userStore.token
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// 4. 响应拦截器
instance.interceptors.response.use(
  (response) => {
    const res = response.data
    if (res.code !== 0) {
      ElMessage.error(res.message || '服务异常')
      return Promise.reject(new Error(res.message || '服务异常'))
    }
    return res
  },
  (error) => {
    if (error.response?.status === 401) {
      const userStore = useUserStore()
      userStore.removeToken()
      router.push('/login')
      return Promise.reject(error)
    }
    ElMessage.error(error.response?.data?.message || '服务异常')
    return Promise.reject(error)
  },
)

// 5. 导出实例和 baseURL
export default instance
// 这里导出一个对象，或者直接导出变量（方便其他文件使用，比如拼接图片地址）
export { baseURL }

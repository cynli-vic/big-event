import request from '@/utils/request'

// 注册请求
export const userRegisterService = ({ username, password, repassword }) => {
  return request.post('/api/reg', {
    username,
    password,
    repassword,
  })
}

// 登陆请求
export const userLoginService = ({ username, password }) =>
  request.post('/api/login', {
    username,
    password,
  })

// 获取用户基本信息
export const userGetInforService = () => request.get('/my/userinfo')

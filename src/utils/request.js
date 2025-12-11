import axios from 'axios'
import { ElMessage } from 'element-plus'

//创建axios实例，统一管理API基础配置
const http = axios.create({
  // 通用请求的地址前缀
  // baseURL: 'https://wechatopen.mynatapp.cc/v3pz',
  baseURL: 'https:/v3pz.itndedu.com/v3pz',
  timeout: 10000, // 超时时间
})

/**
 * 请求拦截器 - Token自动注入
 * 功能：
 * 1. 自动从localStorage获取token并添加到请求头
 * 2. 白名单机制：登录接口不需要token
 * 3. 统一请求头管理，避免在每个请求中重复添加token
 */
http.interceptors.request.use(function (config) {
  //不需要添加token的api白名单
  const whiteUrl = ['/login']
  const token = localStorage.getItem('token')
  if (token && !whiteUrl.includes(config.url)) {
    config.headers['X-token'] = token
    //临时
    //config.headers['auth'] = '13797053405'
  }
  return config;
}, function (error) {
  //对请求错误做些什么
  return Promise.reject(error);
});

/**
 * 响应拦截器
 * 功能：
 * 1. 统一处理业务错误码（code === -1）
 * 2. 统一处理网络错误
 * 3. 友好错误提示
 * 4. 减少业务代码中的错误处理逻辑
 */
http.interceptors.response.use(function (response) {
  //对于接口返回异常的数据，给用户一点提示
  if (response.data.code === -1) {
    ElMessage.warning(response.data.message)
  }
  return response;
}, function (error) {
  //对响应错误做点什么（网络错误、超时等）
  ElMessage.error('网络异常，请检查！')
  return Promise.reject(error);
});

export default http
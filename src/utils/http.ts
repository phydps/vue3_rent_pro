import axios, { AxiosError } from "axios";
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { showToast, showFailToast} from 'vant';
import { type ResultData } from '@/api/index.data'
import Cookies from "js-cookie";
import { COOKIE_CSRF, COOKIE_PHPSESSID } from "@/constant";


// const baseURL: string = import.meta.env.MODE == 'development' ? import.meta.env.VITE_APP_BASE_API:import.meta.env.VITE_APP_BASE_API
const baseURL: string = import.meta.env.VITE_APP_BASE_API;

const RequestEnums = {
  TIMEOUT: 20000,
  OVERDUE: 401, // 登录失效
  FAIL: 400, // 请求失败
  SUCCESS: 200 // 请求成功
}
const config = {
  // 默认地址
  baseURL,
  // 设置超时时间
  timeout: RequestEnums.TIMEOUT as number,
  // 跨域时候允许携带凭证
  withCredentials: true,
}

class HttpRequest {
  // 定义一个axios实例属性
  instance: AxiosInstance
  // 利用构造函数要求传入使用 HttpRequest类时传入参数
  constructor(config: AxiosRequestConfig) {
    this.instance = axios.create(config);

    // 添加所有的实例都有的拦截器
    /**
     * 请求拦截器
     * 客户端发送请求 -> [请求拦截器] -> 服务器
     * token校验(JWT) : 接受服务器返回的token,存储到vuex/pinia/本地储存当中
     */
    this.instance.interceptors.request.use(
      (config: any) => {
        // const token = localStorage.getItem('token') || ''
        // if (token && config.headers) {
        //   typeof config.headers.set === 'function' && config.headers.set('Authorization', token)
        // }
        // config["xxxx"] = "xxx";
        // config.headers["Authorization"] = "Bearer 89fa0926b961edfcfb8206603f6983bdaad435ac2a9948c0ab78de42feba593e";
        // const PHPSESSID = Cookies.get(COOKIE_PHPSESSID) || localStorage.getItem(COOKIE_PHPSESSID);
        // const _CSRF = Cookies.get(COOKIE_CSRF) || localStorage.getItem(COOKIE_CSRF);
        // config.headers["Cookie"] = `${COOKIE_PHPSESSID}=${PHPSESSID};${COOKIE_CSRF}=${_CSRF};`;
        return {
          ...config
          // headers: {
          //   Authorization: token // 请求头中携带token信息
          // }
        }
      },
      (error: AxiosError) => {
        // 请求报错
        Promise.reject(error)
      }
    );
    /**
     * 响应拦截器
     * 服务器换返回信息 -> [拦截统一处理] -> 客户端JS获取到信息
     */
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        const { data } = response // 解构
        if (data.code === RequestEnums.OVERDUE) {
          // 登录信息失效，应跳转到登录页面，并清空本地的token
          // localStorage.setItem('token', '')
          // router.replace({
          //   path: '/login'
          // })
          return Promise.reject(data)
        }
        // 全局错误信息拦截（防止下载文件得时候返回数据流，没有code，直接报错）
        if (data.code && data.code !== RequestEnums.SUCCESS) {
          showFailToast(data.msg); // 此处也可以使用组件提示报错信息
          return Promise.reject(data)
        }
        return data
      },
      (error: AxiosError) => {
        const { response } = error
        if (response) {
          this.handleCode(response.status)
        }
        if (!window.navigator.onLine) {
          showFailToast('网络连接失败')
          // 可以跳转到错误页面，也可以不做操作
          // return router.replace({
          //   path: '/404'
          // });
        }
      }
    )
  };
  handleCode(code: number): void {
    switch (code) {
      case 401:
        showFailToast('登录失败，请重新登录')
        break
      default:
        showFailToast('请求失败')
        break
    }
  }
  // 常用方法封装
  get<T>(url: string, params?: object): Promise<ResultData<T>> {
    return this.instance.get(url, { params })
  }
  post<T>(url: string, params?: object): Promise<ResultData<T>> {
    return this.instance.post(url, params)
  }
  put<T>(url: string, params?: object): Promise<ResultData<T>> {
    return this.instance.put(url, params)
  }
  delete<T>(url: string, params?: object): Promise<ResultData<T>> {
    return this.instance.delete(url, { params })
  }
}

export default new HttpRequest(config)

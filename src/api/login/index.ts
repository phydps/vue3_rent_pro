import http from '@/utils/http';
import { type LoginType } from './indexModel'

// import type {}
const Api = {
  IS_LOGIN : '/auth/sign/is-login',
}

export const getLoginStatusApi = () => {
  return http.get<LoginType>(Api.IS_LOGIN)
}
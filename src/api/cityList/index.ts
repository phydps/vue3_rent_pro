import http from '@/utils/http';
import type { CityItem } from './model';

const API = {
  CITY_LIST:'/area/city',
  CITY_HOT:'/area/hot'
}

export const getCityListApi = (params:{level:number}) => {
  return http.get<CityItem[]>(API.CITY_LIST,params)
}

export const getCityHotApi = () => {
  return http.get<CityItem[]>(API.CITY_HOT)
}
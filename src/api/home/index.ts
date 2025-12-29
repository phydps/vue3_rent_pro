import http from '@/utils/http';
import type { ApplyCountResult, CheckType, GroupItem, ImgItem, LegendListResult, NewsItem, PendingResult, ProcessResult, RealTime, RealTimeParams, RealtimeResult } from "./model"
import type { BasicPageParams } from '../model/baseModel';
// import type { ResultData } from '@/api/index.data';

const API = {
  CHECK_TYPE:'/zsmobile/mobile/get-check-type',
  PENDING:'/zsmobile/document/pending',
  APPLY_COUNT:'/zsmobile/mobile/get-apply-count',
  REAL_TIME:'/alert/problem/real-time',
  PROCESS:'zsmobile/process',
  LEGEND_LIST:'picture/legend/list',
  IMAGE_URLS:'/home/swiper',
  RENT_GROUPS:'home/groups',
  RENT_NEWS:'home/news'
}
// export const getMobileMenu  = () => {
//   return axios.get<ResultData<MenuItem[]>>(Api.GET_MOBILE_MENU)
// }
export const postCheckTypeApi = (params: { room_id?: string | number }) => {
  return http.post<CheckType>(API.CHECK_TYPE,params)
}

export const getPendingApi = (params:BasicPageParams) => {
  return http.get<PendingResult>(API.PENDING,params)
}

export const getApplyCountApi = () => {
  return http.get<ApplyCountResult>(API.APPLY_COUNT)
}

export const getProcessApi = () => {
  return http.get<ProcessResult>(API.PROCESS)
}


export const getRealtimeApi = (params:RealTimeParams) => {
  return http.get<RealtimeResult>(API.REAL_TIME,params)
}

export const getLegendListApi = (params:BasicPageParams) => {
  return http.get<LegendListResult>(API.LEGEND_LIST,params)
}

//首页滚动图
export const getSwipeImgs = () => {
  return http.get<ImgItem[]>(API.IMAGE_URLS)
}

//首页租房小组
export const getGroupsApi = (params:{area:string}) =>{
  return http.get<GroupItem[]>(API.RENT_GROUPS,params)
}

//首页最新资讯
export const getNewsApi = (params:{area:string}) =>{
  return http.get<NewsItem[]>(API.RENT_NEWS,params)
}


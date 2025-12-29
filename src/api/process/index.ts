import http from '@/utils/http';

import type { HotelRoomRequest, HotelRoomResult, RoomDetailResult,MenuItem } from './indexModel'
import type {ResultData} from '@/api/index.data';
const Api =  {
  GET_HOTEL_ROOM : '/index/hotel_room',
  GET_ROOM_DETAIL : 'index/room_detail',
  GET_MOBILE_MENU:'/auth/sign/get-mobile-menus'
}

/**
 * 获取房型介绍接口
 * @param params
 * @returns
 */
export const getHotelRoomApi = (params: HotelRoomRequest) => {
  return http.get<HotelRoomResult>(Api.GET_HOTEL_ROOM, params)
}

/**
 * 获取房型详情
 * @param params
 * @returns
 */
export const getRoomDetailApi = (params: { room_id: string | number }) => {
  return http.get<RoomDetailResult>(Api.GET_ROOM_DETAIL, params)
}


export const getMobileMenu  = () => {
  return http.get<ResultData<MenuItem[]>>(Api.GET_MOBILE_MENU)
}
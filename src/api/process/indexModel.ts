import type { BasicPageParams, BasicFetchResult } from '@/api/model/baseModel'

export interface HotelRoomRequest extends BasicPageParams {
  hotel_id: string
  sort?: string
  [property: string]: any
}

export type HotelRoomResult = BasicFetchResult<HotelRoomItem>

export interface HotelRoomItem {
  content: string
  room_id: string
  room_name: string
  thumbnail: string
  weekdays_price: string
  weekend_price: string
  [property: string]: any
}

export interface RoomDetailResult {
  content: string
  image: Image[]
  room_name: string
  service: string
  weekdays_price: string
  weekend_price: string
  [property: string]: any
}

export interface Image {
  is_vr: string
  name: string
  url: string
  [property: string]: any
}

export interface MenuItem {
  "id": number,
  "title": string,
  "pid": number,
  "icon": string,
  "module": string,
  "description": string,
  "flag": string,
  "url": string,
  "status": number,
  "blank": number,
  "display": number,
  "type": number,
  "application": string,
  "name": string,
  "extra": string,
  "sort": number
  [property: string]: any
}
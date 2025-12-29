import { type ResultData } from '@/api/index.data'



export interface LoginType {
  userType: number,
  url?:string,
  [property: string]: any
}
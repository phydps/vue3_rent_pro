import type { ResultData } from "../index.data"
import type { BasicFetchResult } from "../model/baseModel"


export interface CheckType {
  check_type: string,
  [property: string]: any
}

export type PendingResult = BasicFetchResult<PendingResultItem>

export interface PendingResultItem {
  "id": string,
  "title": string,
  "nodeName": string,
  "creator": string,
  "createdTime": string,
  "WF_OrUnId": string,
  "StartTime": string,
  "system": string,
  "duration": string,
}

export interface ApplyCountResult {
  "apply_count": number,
  "leave_count": number,
  "appeal_count": number,
  [property: string]: any
}

export type ProcessResult = ResultData<ProcessResultItem[]>

export interface ProcessResultItem {
  "folderName": string,
  "folderId": string,
  "WF_OrUnid": string,
  "process": ProcessItem[]
}
export interface ProcessItem {
  "processId": string,
  "folderId": string,
  "name": string,
  "icons": string,
  "processStarter": string,
  "url": string
}

export interface RealTimeParams {
  clock_begin: string,
  clock_end: string,
  sortName: string
}

export interface RealtimeResult {
  rows: RealtimeResultItem[],
  server_time: number
}

export interface RealtimeResultItem {
  "id": number,
  "eventid": number,
  "triggerid": number,
  "clock": number,
  "ns": number,
  "hostid": number,
  "priority": number,
  "httptestid": number,
  "description": string,
  "comments": string,
  "is_unrecovery": number,
  "is_unack": number,
  "r_clock": number,
  "r_ns": number,
  "r_eventid": number,
  "deleted_at": number,
  "closed_by": number,
  "acked_by": number,
  "classification": number,
  "subtype": number,
  "template_id": number,
  "ip": string,
  "name": string,
  "host": string,
  "maintenance_status": number,
  "maintenanceid": null,
  "classification_label": string,
  "classification_name": string,
  "subtype_label": string,
  "vm_pid": string,
  "vm_type": string,
  "vm_tab": string,
  "maintenance_label": string,
  "manual_close": number,
  "trigger_description": string,
}


export interface LegendListResult {
  list: LegendListResultItem[],
  total: number
}

interface LegendListResultItem {
  "id": number,
  "name": string,
  "url": string,
  "description": string,
  "is_system": number
}

export interface ImgItem {
  "id": number,
  "imgSrc": string,
  "alt": string
}

export interface GroupItem {
  "id": number,
  "title": string,
  "desc": string,
  "imgSrc": string,
}


export interface NewsItem {
  "id": number,
  "title": string,
  "from": string,
  "date": string,
  "imgSrc": string,
}
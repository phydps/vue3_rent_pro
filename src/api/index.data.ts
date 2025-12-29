interface Result {
  "status": number,
  "description": string
}

export interface ResultData<T = any> extends Result {
  body: T
}
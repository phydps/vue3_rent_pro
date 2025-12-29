export interface CityItem {
  "label": string,
  "value": string,
  "pinyin": string,
  "short": string
}

export interface CityList {
  cityIndex: string[],
  finalCityList: Object
}
import Mock from "mockjs";
import { type MockParams } from './typing'
import apis1 from "./apis/user";
import userInfo from "./apis/userInfo";
import apis2 from "./apis/goods";
const mocks = [...apis1, ...apis2, ...userInfo];
//设置延时时间
Mock.setup({
  timeout: "300",
});
 
export function mockXHR() {
  let i: MockParams;
  for (i of mocks) {
    Mock.mock(new RegExp(i.url), i.type || "get", i.response);
  }
}
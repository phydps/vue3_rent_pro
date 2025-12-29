/**
 * 手动引入函数式组件
 * https://vant-contrib.gitee.io/vant/#/zh-CN/quickstart#4.-yin-ru-han-shu-zu-jian-de-yang-shi
 */
// Toast
import { showToast } from "vant";
import "vant/es/toast/style";

// Dialog
import { showDialog } from "vant";
import "vant/es/dialog/style";

// Notify
import { showNotify } from "vant";
import "vant/es/notify/style";

// ImagePreview
import { showImagePreview } from "vant";
import "vant/es/image-preview/style";

export const useVantHookComponents = (app:any) => {
  app.use(showToast);
  app.use(showDialog);
  app.use(showNotify);
  app.use(showImagePreview);
};

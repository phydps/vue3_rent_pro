<template>
  <div>
    测试
  </div>

</template>

<script lang='ts' setup>
import { getLoginStatusApi } from '@/api/login';
import { getMobileMenu } from '@/api/process/index';
import { postCheckTypeApi, getPendingApi, getApplyCountApi, getProcessApi, getRealtimeApi, getLegendListApi } from '@/api/home/index';

import { ref, reactive, onBeforeMount,computed } from 'vue'
import { Dialog, Toast } from "vant";
import type { RealtimeResult, RealtimeResultItem } from '@/api/home/model';


const _fetch = async () => {

  getLoginStatusApi().then((res3) => {
    console.log('res3', res3.body);
  })
  getMobileMenu().then((res4) => {
    console.log('res4', res4.body);
  })
  postCheckTypeApi({}).then((res) => {
    console.log('res', res.body);
  })
  getPendingApi({ page: 1, pageSize: 1 }).then((res) => {
    console.log('res5', res.body);
  })
  getApplyCountApi().then((res) => {
    console.log('res6', res.body);
  })
  getProcessApi().then((res) => {
    console.log('res7', res.body);
  })
  const params = {
    clock_begin: '2025-12-22 11:07:28',
    clock_end: '2025-12-25 11:07:28',
    sortName: 'last_clock'
  }
  getRealtimeApi(params).then((res) => {
    console.log('res8', res.body);
    alertList.value = res.body.rows;

  })
  getLegendListApi({ page: 10, pageSize: 10000 }).then((res) => {
    console.log('res9', res.body);
  })
}
onBeforeMount(() => {
  _fetch();
})
const check_type = ref("");
const alertList = ref<RealtimeResultItem[]>();

//用户类型 0用户 1管理
const userType = ref(null);
const menus = ref<{ title: string; name: string; extra?: string }[]>([]);

// 引入图标
const btnList = computed(() => {
  const arr = [
    {
      text: "一键签到",
      value: "signIn",
      key: "check_in",
      event: () => {
        jumpToSign("signIn");
      }
    },
    {
      text: "一键签退",
      value: "signOut",
      key: "check_out",
      event: () => {
        jumpToSign("signOut");
      }
    },
    {
      text: "扫一扫",
      value: "scanQRCode",
      key: "scanQRCode",
      event: () => {
        toggleQRCodeScanner(false);
      }
    },
  ];
  if (!menus.value.find(item => { return item.name ===  "manage"})) return arr;
  return [
    ...arr,
    {
      text: "管理视图",
      value: "manage",
      key: "manage",
      event: () => {
        jumpToManage();
      }
    }
  ];
});


const dutyList = computed(() => {
  if (!menus.value.map(item => { return item.title }).find(item => { return item === "值班管理"})) return [];
  const baseDutyList = [
    {
      label: "重保值班",
      value: "DutyList",
      icon: "duty-list",
    },
    {
      label: "日常值班",
      value: "signList",
      icon: "sign-list"
    },
    {
      label: "我的值班",
      value: "MyDuty",
      icon: "my-duty"
    }
  ];

  return baseDutyList.filter(item => {
    if ('type' in item && item.type) {
      return menus.value.find(menu => {
        let extra: { type?: string } = {};
        if (menu.extra === "") {
          extra["type"] = "";
        } else {
          extra = JSON.parse(menu.extra ?? "{}");
        }
        return menu.name === item.value && extra.type === (item.type ?? "");
      });
    } else {
      return menus.value.find(menu => {
        return menu.name === item.value;
      });
    }
  });
});

</script>

<style lang="scss">
.van-notice-bar__content {
  position: relative;
  white-space: nowrap;
  -webkit-transition-timing-function: linear;
  transition-timing-function: linear;
}
</style>
<style lang="scss" scoped>
// ::-webkit-scrollbar {
//   display: none;
// }
// /* 启用滚动 */
// .scrollable {
//   overflow: auto;
//   -webkit-overflow-scrolling: touch; /* 移动端使用触摸滚动 */
// }

#bg {
  width: 100%;
  z-index: 505;
  margin: 0px;
  padding: 0px;
  // position: fixed;
  overflow-y: auto;
  min-height: 100%;
  background: linear-gradient(177deg, #ecf3fd 0%, #ecf3fd 100%);
  // scrollbar-width: none; /* Firefox */
  // overflow: auto;

  .home_header_img {
    width: 100%;
    height: 220px;
    border-radius: 4px;
    box-shadow: 0 1px 1px 0 rgba(255, 255, 255, 0.69);
    z-index: 0;
    position: fixed;
    top: 0;
    border-radius: 20%;
    /* 创建圆形弧度 */
    border-top-right-radius: 0;
    /* 左侧半圆 */
    border-top-left-radius: 0;
    /* 右侧半圆 */
    border-radius: 20%;
    /* 创建圆形弧度 */
    border-top-right-radius: 0;
    /* 左侧半圆 */
    border-top-left-radius: 0;
    /* 右侧半圆 */
  }
}

.view-home {
  width: 100%;
  min-height: 100%;
  // padding: 0px 20px 20px 20px;
  // padding: 0px 20px 20px 20px;
  overflow: auto;
  // background: linear-gradient(177deg, #ecf3fd 0%, #e8f0fc 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 510;
  padding-bottom: 20px;
  position: absolute;
  left: 0px;
  top: 0px;

  .view-home-banner {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    // margin: 100px 15px 0 15px;
    // padding: 15px;
    width: 100%;
    height: 130px;
    background: linear-gradient(180deg, #B6D2FF 0%, #FFFFFF 100%);
    box-shadow: inset 0px 0px 12px 0px rgba(255, 255, 255, 0.7225);
    border-radius: 12px;
    // position: fixed;
    top: 1%;


    .banner-top {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: flex-end;
      width: 100%;
      height: 76px;

      .banner-top-right {
        position: absolute;
        left: 10%;
        top: 10%;

        .sign-btn {
          font-size: 14px;
          font-weight: bold;
          color: #333333;
          border: 2px solid rgba(255, 255, 255, 0.4557);
          box-shadow: inset 0px 0px 11px 0px rgba(255, 255, 255, 0.9903);
        }
      }
    }
  }

  .header-btn {
    width: 90px;
    height: 41px;
    margin-bottom: 12px;
    margin-right: 8px;
    font-size: 14px;
    color: #fff;
    background: #347FFF;
    border-radius: 6px;
  }

  .holder {
    // position: fixed;
    height: 40px;
  }

  .sign {
    width: 100%;
    text-align: center;
    margin-bottom: 45px;

    .cell {
      border-radius: 10px;
    }

    &_button {
      width: 110px;
      height: 110px;
      border-radius: 50%;
      box-shadow: 0 3px 10px 0 rgba(61, 101, 232, 0.873),
        inset 0 3px 25px 0 rgba(61, 101, 232, 0.873);
      // background: linear-gradient(317deg, #1842d9 0%, #7e9eff 100%); 

    }
  }

  .btnmgr {
    border-radius: 0px 0px 6px 6px;
    box-shadow: 0 1px 4px 0 rgba(255, 255, 255, 0.873);
  }

  #home__sign-map {
    display: none;
  }

  &__header {
    // display: flex;
    display: none;
    flex: auto;
    height: 140px;
    align-items: center;
    justify-content: space-between;
    // position: absolute;
    // z-index: 1010;

    &-img {
      width: 140px;
      height: 140px;
    }

    // &-right {
    //   display: flex;
    // }

    .header-btn {
      width: 94px;
      height: 36px;
      margin-bottom: 11px;
      font-size: 14px;
      color: #fff;
      background: linear-gradient(317deg, #1842d9 0%, #7e9eff 100%);
      border-radius: 6px;
    }

    .sign-info {
      height: 17px;
      font-size: 12px;
      line-height: 17px;
      color: rgb(18 20 47 / 50%);
    }
  }

  &__msg {
    height: 28px;
    margin-bottom: 12px;
    font-size: 12px;
    line-height: 24px;
    color: #12142f;
    background: #ffffff8a;
    border-radius: 6px;
    // box-shadow: inset 0 1px 1px 0 rgb(255 255 255 / 69%);
    box-shadow: 0 1px 2px 0 rgba(169, 168, 168, 0.873);
  }

  // 流程中心
  .process-card {
    box-shadow: 0 0px 1px 0 rgba(169, 168, 168, 0.873);

    .process-body {
      padding: 12px 0;
      display: flex;
      height: 100%;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;


      .process-item {
        display: flex;
        width: 150px;
        //width: 100%;
        height: 50px;
        padding: 12px;
        font-size: 12px;
        color: #12142f;
        background: linear-gradient(140deg, #f7f9fe 0%, #f3f5f8 100%);
        border-radius: 9px;
        align-items: center;
        justify-content: space-between;
      }
    }
  }

  // 工单处理
  .work-order-card {
    height: 205px;
  }

  // 值班管理
  .duty-card {
    height: 120px;
  }
}

.flex-col {
  display: flex;
  flex-direction: column;
}

.flex-row {
  flex-direction: row;
  display: flex;
}

.flex-wrap {
  flex-wrap: wrap;
  display: flex;
}

.flex-nowrap {
  display: flex;
  flex-wrap: nowrap;
}

.ju-center {
  justify-content: center;
}

.ju-start {
  justify-content: flex-start;
}

.ju-end {
  justify-content: flex-end;
}

.ju-between {
  justify-content: space-between;
}

.ju-around {
  justify-content: space-around;
}

.al-center {
  align-items: center;
}

.al-start {
  align-items: flex-start;
}

.al-end {
  align-items: flex-end;
}
</style>

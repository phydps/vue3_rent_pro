<template>
  <div className="homeSwiper">
    <div className="homeTop">
      <div className="topImageSwiper">
        <!-- {/* 轮播图数据加载完，再加载swiper */} -->
        <van-swipe :autoplay="3000" lazy-render class="swipe_zone">
          <van-swipe-item v-for="image in images" :key="image.id">
            <a href="http://itcast.cn" style="display:inline-block;width:100%; height: 212px;" key={item.id}>
              <img :src="`${img_url}${image.imgSrc}`" alt="" />
            </a>
          </van-swipe-item>
        </van-swipe>
        <!-- {/* 搜索框 */} -->
        <div className="search-box">
          <div className="search">
            <div className="location" @click="changeCity">
              <span className="name">{{ curCityName }}</span>
              <van-icon name="arrow-down" />
            </div>

            <div className="form">
              <i className="iconfont icon-seach" />
              <span className="text">请输入小区或地址</span>
            </div>
          </div>
          <div className="iconfont icon-map">
            <van-icon name="location-o" />
          </div>
        </div>
      </div>
    </div>
    <!-- {/* 导航菜单 */} -->
    <div className="menuNav">
      <template v-for="item in navs" :key="item.id">
        <div className="menuNavItem">
          <img :src="item.img" alt=""></img>
          <div>{{ item.title }}</div>
        </div>
      </template>
    </div>
    <!-- {/* 租房小组 */} -->
    <div className="group">
      <h3 className="group-title">
        租房小组 <span className="more">更多</span>
      </h3>
      <van-grid :column-num="2" direction="horizontal" class="van-grid_zone">
        <template v-for="item in groups" :key="item.id">
          <van-grid-item class="grid_item_zone">
            <div className="desc">
              <p className="title">{{ item.title }}</p>
              <span className="info">{{ item.desc }}</span>
            </div>
            <img :src="`${img_url}${item.imgSrc}`" alt="" />
          </van-grid-item>
        </template>
      </van-grid>
    </div>
    <!-- {/* 最新资讯 */} -->
    <div className="news">
      <h3 className="group-title">最新资讯</h3>
      <template v-for="item in news" key={item.id}>
        <div className="news-item" >
          <div className="imgwrap">
            <img className="img" :src="`${img_url}${item.imgSrc}`" alt="" />
          </div>
          <div className="newsContent">
            <h3 className="title">{{item.title}}</h3>
            <div className="info">
              <span>{{item.from}}</span>
              <span>{{item.date}}</span>
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>

</template>

<script lang='ts' setup>
import { ref, reactive, onMounted, computed } from 'vue';
import { getSwipeImgs, getGroupsApi, getNewsApi } from '@/api/home/index';
import type { ImgItem, GroupItem, NewsItem } from '@/api/home/model';
import { useRouter } from "vue-router";
import Nav1 from "@/assets/images/nav-1.png";
import Nav2 from "@/assets/images/nav-2.png";
import Nav3 from "@/assets/images/nav-3.png";
import Nav4 from "@/assets/images/nav-4.png";
const router = useRouter();
// 导航菜单数据
const navs = [
  {
    id: 1,
    img: Nav1,
    title: "整租",
    path: "/list",
  },
  {
    id: 2,
    img: Nav2,
    title: "合租",
    path: "/list",
  },
  {
    id: 3,
    img: Nav3,
    title: "地图找房",
    path: "/map",
  },
  {
    id: 4,
    img: Nav4,
    title: "去出租",
    path: "/rent/add",
  },
];
const images = ref<ImgItem[]>()
onMounted(() => {
  getHomeSwiper();
  getGroups();
  getNews();
});

const getHomeSwiper = () => {
  getSwipeImgs().then((res) => {
    console.log('res', res)
    if (200 == res.status) {
      images.value = res.body
    }
    console.log('res', images.value)

  })
}
//图片前缀
const img_url = computed(() => {
  const processStatus = import.meta.env.VITE_APP_BASE_API;
  return processStatus
})

//租房小组
const groups = ref<GroupItem[]>()
const getGroups = () => {
  const params = {
    area: 'AREA%7C88cff55c-aaa4-e2e0'
  }
  getGroupsApi(params).then((res) => {
    console.log('res小组', res)
    groups.value = res.body
  })
}

// 最新资讯
const news = ref<NewsItem[]>()
const getNews = () => {
  const params = {
    area: 'AREA%7C88cff55c-aaa4-e2e0'
  }
  getNewsApi(params).then((res) => {
    console.log('res资讯', res)
    news.value = res.body
  })
}

const curCityName = ref('上海')
const changeCity = () => {
  router.push({ path: '/citylist' });
}
</script>

<style scoped lang="scss">
.homeSwiper {
  // width: 100%;
  // position: fixed;
  top: 0px;

  .topImageSwiper {
    // height: 212px;
    position: relative;

    .swipe_zone {
      width: 100vw;
      height: 212px;
    }

    .search-box {
      position: absolute;
      top: 25px;
      width: 100%;
      padding: 0 10px;
      display: flex;

      // 左侧白色区域
      .search {
        display: flex;
        flex: 1;
        height: 34px;
        margin: 0 10px;
        padding: 5px 5px 5px 8px;
        border-radius: 3px;
        background-color: #fff;

        // 位置
        .location {
          line-height: 24px;

          .icon-arrow {
            margin-left: 2px;
            font-size: 12px;
            color: #7f7f80;
          }
        }

        // 搜索表单
        .form {
          border-left: solid 1px #e5e5e5;
          margin-left: 12px;
          line-height: 24px;

          .icon-seach {
            vertical-align: middle;
            padding: 0 2px 0 12px;
            color: #9c9fa1;
            font-size: 15px;
          }

          .text {
            padding-left: 4px;
            font-size: 13px;
            color: #9c9fa1;
          }
        }
      }

      // 右侧地图图标
      .icon-map {
        font-size: 25px;
        color: #fff;
        line-height: 34px;
      }
    }
  }

  .menuNav {
    display: flex;
    margin: 0;
    padding: 10px 0;
    justify-content: space-around;
    min-height: 48px;
    background-color: #fff;
    color: rgb(51, 51, 51);

    .menuNavItem {
      width: 15%;
      text-align: center;

      img {
        width: -webkit-fill-available;
      }

      span {
        font-size: 13px;
        font-weight: normal;
      }
    }
  }

  // 租房小组样式：
  .group {
    background-color: #f6f5f6;
    overflow: hidden;
    padding: 0 10px;

    .group-title {
      position: relative;
      margin: 15px 0px 15px 10px;
      font-size: 15px;
      color: rgb(51, 51, 51);
      font-weight: 700;

      .more {
        color: #787d82;
        position: absolute;
        right: 0;
        font-size: 14px;
        font-weight: normal;
      }
    }

    // 覆盖默认背景色
    // .amd-grid .amd-flexbox {
    //   background-color: inherit;

    //   .am-flexbox-item .am-grid-item-content {
    //     padding: 0;
    //     padding-bottom: 10px;
    //   }
    // }

    .group-item {
      height: 75px;

      .desc {
        .title {
          font-weight: bold;
          font-size: 13px;
          margin-bottom: 5px;
        }

        .info {
          font-size: 12px;
          color: #999;
        }
      }

      img {
        width: 55px;
      }
    }

    .van-grid_zone {
      .grid_item_zone {
        margin-bottom: 10px;
        height: 75px;

        .desc {
          .title {
            font-weight: bold;
            font-size: 13px;
            margin-bottom: 5px;
            color: rgb(51, 51, 51);
          }

          .info {
            font-size: 12px;
            color: #999;
          }
        }

        img {
          width: 55px;
          height: 55px;
        }

        &:nth-child(odd) {
          padding-right: 10px;
        }
      }
    }
  }

  //资讯样式
  .news {
    padding: 10px;
    background-color: #fff;
    overflow: hidden;

    .group-title {
      margin: 10px 0 5px 10px;
      font-size: 15px;
      color: rgb(51, 51, 51);
      font-weight: 700;
    }

    .news-item {
      height: 120px;
      padding: 15px 10px 15px 0;
      border-bottom: 1px solid #e5e5e5;
    }

    .news-item:last-child {
      border: 0;
    }

    .imgwrap {
      float: left;
      height: 90px;
      width: 120px;
    }

    .img {
      height: 90px;
      width: 120px;
    }

    .newsContent {
      overflow: hidden;
      height: 100%;
      padding-left: 12px;
      display: flex;
      justify-content: space-between;
      flex-direction: column;
    }

    .title {
      margin-bottom: 15px;
      font-size: 14px;
      color: rgb(51, 51, 51);
      font-weight: 700;
    }

    .info {
      width: 100%;
      color: #9c9fa1;
      font-size: 12px;
      display: flex;
      justify-content: space-between;
    }

    .message-title {
      margin-bottom: 48px;
    }
  }
}
</style>
<template>
  <div className="rentLayout">
    <div className="homeContent">
      <router-view/>
    </div>
    <div className="bottom">
      <!-- {/* 底部菜单 */} -->
      <van-tabbar v-model="active" route>
        <template v-for="item in tabItems" :key="`tab_${item.icon}`">
          <van-tabbar-item :to="item.path" :icon="item.icon" >{{ item.title }}</van-tabbar-item>
        </template>
      </van-tabbar>
    </div>
  </div>

</template>

<script lang='ts' setup>
import { ref, reactive } from 'vue'
import { createApp } from 'vue';
import { Tabbar, TabbarItem } from 'vant';
const active = ref(0);
const tabItems = [
  {
    title: "首页",
    path: "/home",
    icon:'wap-home-o'
  },
  {
    title: "找房",
    path: "/list",
    icon:"search"
  },
  {
    title: "资讯",
    path: "/news",
    icon:"newspaper-o"
  },
  {
    title: "我的",
    path: "/profile",
    icon:"user-o"
  },
];

</script>

<style scoped lang="scss">
.rentLayout {
  padding-bottom: 50px;
  .bottom {
    // .adm-tab-bar {
    //   border-top: solid 1px var(--adm-color-border);
    //   overflow: hidden;
    //   width: 100%;
    //   position: fixed;
    //   bottom: 0;
    //   background-color: #fff;
    // }
  }
}
</style>
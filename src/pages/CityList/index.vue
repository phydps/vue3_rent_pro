<template>

  <div className="citylist">
    <van-nav-bar title="城市选择" left-arrow @click-left="onClickLeft" class="title-zone"/>
    <van-index-bar :indexList="cityIndex">
      <!-- <van-index-anchor index="A" />
      <van-cell title="文本" /> -->
      <template v-for="item in list?.finalCityList">
        <van-index-anchor :index="item.key" />
        <template v-for="itamInner in item.value">
          <van-cell :title="itamInner.label" />
        </template>
      </template>
    </van-index-bar>
  </div>

</template>

<script lang='ts' setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRouter } from "vue-router";
import { getCityListApi, getCityHotApi } from '@/api/cityList/index'
import type { CityItem,CityList } from '@/api/cityList/model';
import {formatDataList} from '@/utils/util';

const router = useRouter();
const onClickLeft = () => {
  router.back()
}

const list = ref<CityList>();

const getCityList = () => {
  const params = {
    level: 1
  }
  let temp = []
  getCityListApi(params).then((res) => {
    if (200 == res.status) {
      const temp = formatDataList(res.body)
      console.log('res', temp)
      list.value = temp
    }
  })
  getCityHotApi().then((res) => {
    if (200 == res.status) {
      // cityList.value = res.body
      // cityList["hot"] = res.body;
      list.value?.cityIndex.unshift("hot");
    }
  })
}
onMounted(() => {
  getCityList();
});

const cityIndex = computed(() => {
  return list.value?.cityIndex
})

const cityList = computed(() => {
  return list.value?.finalCityList
})
</script>

<style scoped lang="scss">
.citylist {
  color: #333;
  height: 100%;
  .title-zone{
    background-color: #f6f5f6;
  }
  .city {
    .title {
      font-size: 14px;
      padding: 10px 15px;
      color: #999;
    }

    .name {
      width: 100%;
      height: 50px;
      padding: 0 15px;
      line-height: 50px;
      border-bottom: 1px solid #eeeeee;
      font-size: 16px;
      color: #333;
      background: #fff;
      cursor: pointer;
    }
  }
  //右侧侧边栏
  .cityIndex {
    position: absolute;
    display: flex;
    flex-direction: column;
    right: 5px;
    z-index: 1;
    height: 90%;
    box-sizing: border-box;
    padding-top: 20px;
    text-align: center;

    .city-index-item {
      flex: 1;
    }

    .index-active {
      color: #fff;
      background-color: #21b97a;
      border-radius: 100%;
      display: inline-block;
      font-size: 12px;
      width: 15px;
      height: 15px;
      line-height: 15px;
    }
  }
}
</style>
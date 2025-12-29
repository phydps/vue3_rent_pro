<script setup lang="ts">
import { ref, onBeforeMount } from 'vue';
import { useRoute } from "vue-router";

import { info } from "@/api";
import { getLoginStatusApi } from '@/api/login';
import { getMobileMenu } from '@/api/process/index';
import { postCheckTypeApi, getPendingApi, getApplyCountApi,getProcessApi,getRealtimeApi, getLegendListApi } from '@/api/home/index';
import { getHotelRoomApi, getRoomDetailApi } from '@/api/room/index'
import type { HotelRoomItem } from '@/api/room/indexModel'

const route = useRoute();

defineProps<{ msg: string }>()

const count = ref(0)
let loading = ref<boolean>(false);
let sidebar = ref<any>({});

// const _fetch = async (): Promise<void> => {
//     const routeName = route.name as string;
//     try {
//         loading.value = true;
//         const res = await info();
//         if (!res || !res.data) return;
//         sidebar.value = res.data;
//     } finally {
//         loading.value = false
//     }
// }

const _fetch = async () => {

  getLoginStatusApi().then((res3) => {
    console.log('res3', res3.data);
  })
  getMobileMenu().then((res4) => {
    console.log('res4', res4.data);
  })
  postCheckTypeApi({}).then((res) => {
    console.log('res', res.data);
  })
  getPendingApi({ page: 1, pageSize: 1 }).then((res) => {
    console.log('res5', res.data);
  })
  getApplyCountApi().then((res) => {
    console.log('res6', res.data);
  })
  getProcessApi().then((res) => {
    console.log('res7', res.data);
  })
  const params = {
    clock_begin:'2025-12-22 11:07:28',
    clock_end:'2025-12-25 11:07:28',
    sortName:'last_clock'
  }
  getRealtimeApi(params).then((res) => {
    console.log('res8', res.data);
  })
  getLegendListApi({ page: 10, pageSize: 10000 }).then((res) => {
    console.log('res9', res.data);
  })
}
onBeforeMount(() => {
  _fetch();
})

</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <button type="button" @click="count++">count is {{ count }}</button>
    <p>
      Edit
      <code>components/HelloWorld.vue</code> to test HMR
    </p>
  </div>

  <p>
    Check out
    <a href="https://vuejs.org/guide/quick-start.html#local" target="_blank">create-vue</a>, the official Vue + Vite
    starter
  </p>
  <p>
    Learn more about IDE Support for Vue in the
    <a href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support" target="_blank">Vue Docs Scaling up Guide</a>.
  </p>
  <p class="read-the-docs">Click on the Vite and Vue logos to learn more</p>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>

<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue';
import Home from '@/pages/view-home.vue';
import { RouterView } from "vue-router";

</script>
<template>
  <!-- <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div> -->
  <!-- <HelloWorld msg="Vite + Vue" /> -->
<!-- <Home /> -->
<RouterView />
</template>

<style scoped>
</style>

<template>
  <div class="app-container">
    <!-- 路由出口：所有页面在这里渲染 -->
    <router-view></router-view>
    <!-- 登录 和 注册页都不显示底脚 -->
    <Footer v-if="$route.path !== '/login' && $route.path !== '/register'" />
  </div>
</template>


<script setup>
import Footer from './components/Footer.vue'
</script>

<style>
html,body{ margin:0; padding:0; height:100%; background:#d4f1e0; }
.app-container{ min-height:100vh; display:flex; flex-direction:column; background: linear-gradient(135deg, #fff9c4 0%, #d4f1e0 100%); }
</style>
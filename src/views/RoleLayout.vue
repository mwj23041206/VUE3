<template>
  <div class="role-layout">
    <NavBar />
    <RolePage />
  </div>
</template>

<script setup>
import NavBar from '../components/NavBar.vue'
import RolePage from './RolePage.vue' // 引入核心角色页
</script>

<style scoped>
.role-layout{ width:100%; min-height:100vh; background: linear-gradient(135deg, #fff9c4 0%, #d4f1e0 100%); }
</style>
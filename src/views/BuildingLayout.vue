<template>
  <div class="building-layout">
    <NavBar />
    <div class="building-container">
      <div class="building-sidebar">
        <router-link 
          v-for="building in buildingList" 
          :key="building.id"
          :to="`/building/${building.id}`"
          :class="{ active: $route.params.buildingId == building.id || ($route.path === '/building' && building.id === 1) }"
        >
          {{ building.name }}
        </router-link>
      </div>
      <!-- 右侧建筑详情（嵌套路由出口） -->
      <div class="building-content">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import NavBar from '../components/NavBar.vue'

// 建筑列表数据
const buildingList = ref([
  { id: 1, name: "薰华麓苒" },
  { id: 2, name: "客聚灯察" },
  { id: 3, name: "晴檐莳药" },
  { id: 4, name: "琅环画阁" },
  { id: 5, name: "财禄时绥" }
])
</script>

<style scoped>
.building-layout{ 
  min-height:100vh; 
  background: linear-gradient(135deg, #fff9c4 0%, #d4f1e0 100%);
  overflow-x: hidden;
}
.sub-nav{ 
  display:flex; 
  background:#fff9c4; 
  padding:8px 20px; 
  border-bottom:2px solid #ffd54f;
  box-shadow:0 2px 8px rgba(0,0,0,0.05);
}
.sub-nav a{ 
  color:#5a6b5c; 
  text-decoration:none; 
  padding:8px 20px; 
  margin-right:4px; 
  border-radius:20px 20px 0 0; 
  font-size:15px; 
  font-weight:600;
  transition:all .3s ease;
}
.sub-nav a:hover{
  color:#2c5f3a;
  background: rgba(212, 241, 224, 0.5);
}
.sub-nav a.active{ 
  background:#d4f1e0; 
  color:#2c5f3a; 
  border:2px solid #ffd54f; 
  border-bottom:none;
  box-shadow:0 -2px 6px rgba(0,0,0,0.05);
}
.building-container{ 
  display:flex; 
  padding:25px 20px; 
  gap:25px;
  max-width:1400px;
  margin:0 auto;
}
.building-sidebar{ 
  width:140px; 
  background:#fff9c4; 
  border:2px solid #ffd54f; 
  border-radius:20px; 
  padding:15px 0;
  box-shadow:0 4px 12px rgba(0,0,0,0.08);
  transition:all .3s ease;
}
.building-sidebar:hover{
  box-shadow:0 6px 16px rgba(0,0,0,0.1);
}
.building-sidebar a{ 
  display:block; 
  padding:14px 18px; 
  color:#5a6b5c; 
  text-decoration:none; 
  font-size:15px; 
  border-radius:15px; 
  margin:6px 10px; 
  transition:all .3s ease;
  position:relative;
  font-weight:600;
  font-family: "楷体";
}
.building-sidebar a:hover{ 
  background:#d4f1e0; 
  color:#2c5f3a;
  transform: translateX(5px);
}
.building-sidebar a.active{ 
  background:#a8e6cf; 
  color:#2c5f3a; 
  font-weight:700;
  box-shadow:0 2px 6px rgba(168, 230, 207, 0.4);
}
.building-sidebar a.active::before{
  content: "";
  position: absolute;
  left: 8px;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 18px;
  background: #ffd54f;
  border-radius: 2px;
}
.building-content{ 
  flex:1; 
  background:#fff; 
  border:2px solid #ffd54f; 
  border-radius:20px; 
  padding:25px; 
  box-shadow:0 6px 16px rgba(0,0,0,0.08);
  transition:all .3s ease;
}
.building-content:hover{
  box-shadow:0 8px 20px rgba(0,0,0,0.1);
}
/* 响应式适配 - 小屏幕优化 */
@media (max-width: 768px) {
  .building-container{
    flex-direction: column;
    padding: 15px;
    gap: 15px;
  }
  .building-sidebar{
    width: 100%;
  }
  .building-sidebar a{
    display: inline-block;
    margin: 5px;
  }
  .building-content{
    padding: 20px 15px;
  }
  .sub-nav{
    flex-wrap: wrap;
    justify-content: center;
    padding: 8px 10px;
  }
  .sub-nav a{
    padding: 8px 15px;
    margin: 0 2px 5px;
  }
}
</style>
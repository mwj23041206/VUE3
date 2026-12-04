<template>
  <div class="nav-bar">
    <div class="game-logo">
      <img src="../assets/图标.jpg" alt="游戏图标" class="logo-icon" />
      <span class="logo-text">桃源深处有人家</span>
    </div>
    <!-- 导航链接 -->
    <router-link to="/game">游戏介绍</router-link>
    <router-link to="/role">角色介绍</router-link>
    <router-link to="/building">建筑介绍</router-link>
    <router-link to="/video-list">相关视频</router-link>
    <button class="logout-btn" @click="handleLogout">退出</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

const handleLogout = () => {
  localStorage.removeItem('isLogin')
  localStorage.removeItem('loginUser')
  router.push('/login')
}
</script>

<style scoped>
.nav-bar{ 
  background: linear-gradient(90deg, #a8e6cf 0%, #95d5b2 100%); 
  padding:14px 24px; 
  display:flex; 
  gap:28px; 
  align-items:center; 
  position:relative;
  border-radius: 0 0 16px 16px;
  box-shadow:0 4px 12px rgba(0,0,0,0.08);
}
.game-logo{ 
  display:flex; 
  align-items:center; 
  gap:10px; 
  margin-right:16px; 
  padding-right:16px;
  border-right: 1px solid rgba(44,95,58,0.2);
}
.logo-icon{ 
  width:36px; 
  height:36px; 
  border-radius:50%; 
  object-fit:cover; 
  border:2px solid #fff; 
  box-shadow:0 3px 6px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
}
.game-logo:hover .logo-icon{
  transform: rotate(5deg) scale(1.05);
  box-shadow:0 4px 8px rgba(0,0,0,0.15);
}
.logo-text{ 
  color:#2c5f3a; 
  font-size:18px; 
  font-weight:700; 
  white-space:nowrap; 
  text-shadow:1px 1px 2px #fff9c4;
  font-family: "华文行楷";
  letter-spacing:1px;
  transition: all 0.3s ease;
}
.game-logo:hover .logo-text{
  color:#1e4628;
}
.nav-bar a{ 
  color:#2c5f3a; 
  text-decoration:none; 
  font-size:16px; 
  padding:8px 12px; 
  border-bottom:2px solid transparent; 
  transition:all .3s ease; 
  font-weight:600;
  border-radius: 8px;
  position: relative;
}
.nav-bar a:hover{ 
  color:#ffb74d; 
  background: rgba(255,249,196,0.4);
  transform: translateY(-2px);
}
.nav-bar a.router-link-active{ 
  color:#ffb74d; 
  border-bottom-color:#ffb74d;
  background: rgba(255,249,196,0.3);
}
.nav-bar a.router-link-active::after{
  content: "";
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
  width: 8px;
  height: 8px;
  background: #ffb74d;
  transform: translateX(-50%) rotate(45deg);
}
.logout-btn{ 
  position:absolute; 
  top:50%; 
  right:24px;
  transform: translateY(-50%);
  padding:6px 12px; 
  background:#ffb74d; 
  color:#fff; 
  border:none; 
  border-radius:12px; 
  cursor:pointer; 
  font-size:12px; 
  font-weight:600; 
  transition:all .3s ease;
  box-shadow:0 2px 4px rgba(0,0,0,0.08);
}
.logout-btn:hover{ 
  background:#ff9800; 
  transform: translateY(-50%) scale(1.05);
  box-shadow:0 3px 6px rgba(255,152,0,0.2);
}
/* 响应式适配 - 小屏幕优化 */
@media (max-width: 768px) {
  .nav-bar{
    padding:12px 16px;
    gap:16px;
    flex-wrap: wrap;
    justify-content: center;
  }
  .game-logo{
    margin-right: 0;
    padding-right: 0;
    border-right: none;
    margin-bottom: 8px;
    width: 100%;
    justify-content: center;
  }
  .logout-btn{
    position: static;
    transform: none;
    margin-top: 8px;
    width: 100%;
  }
}
</style>
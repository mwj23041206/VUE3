<template>
  <div class="game-page">
    <NavBar /> 
    <div class="section-title-wrapper">
      <h3 class="section-title">视频列表</h3>
    </div>
    <div class="video-list">
      <router-link 
        v-for="video in videoList" 
        :key="video.id" 
        :to="`/video-detail/${video.id}`" 
        class="video-item"
      >
        <img :src="video.cover" alt="视频封面" class="video-cover">
        <div class="video-info">
          <h3 class="video-title"><span class="wave">{{ video.title }}</span></h3>
          <p class="video-author">UP主:{{ video.author }}</p>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { videoList } from '../VideoData';
import NavBar from '../components/NavBar.vue'; // 引入导航栏
</script>

<style scoped>
.game-page{ 
  min-height:100vh; 
  background: linear-gradient(135deg, #fff9c4 0%, #d4f1e0 100%); 
  padding: 0 15px 40px;
  overflow-x: hidden;
}
.section-title-wrapper {
  width:98%; 
  margin: 0 auto 20px;
  padding-top: 20px;
}
.section-title{ 
  color:#2c5f3a; 
  font-size:26px; 
  margin-bottom:25px; 
  padding-bottom:10px; 
  border-bottom:3px solid #ffd54f;
  font-weight:600;
  position: relative;
  font-family: "楷体";
}
.section-title::after{
  content: "";
  position: absolute;
  bottom: -3px;
  left: 0;
  width: 10px;
  height: 10px;
  background: #ffd54f;
  transform: rotate(45deg);
}
.video-list {
  width:98%; 
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  gap: 25px;
  justify-content: center;
  padding: 10px 0;
}
.video-item {
  width: 300px;
  background: #fff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow:0 4px 12px rgba(0,0,0,0.06);
  transition: all 0.3s ease;
  text-decoration: none;
  border: 2px solid #ffd54f;
}
.video-item:hover {
  transform: translateY(-5px);
  box-shadow:0 8px 20px rgba(0,0,0,0.12);
}
.video-cover {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 15px 15px 0 0;
}
.video-info {
  padding: 15px 10px;
}
.video-title {
  color: #2c5f3a;
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: "楷体";
}
.video-author {
  color: #5a6b5c;
  font-size: 14px;
  margin: 0;
  font-family: "楷体";
}
.wave {
  position: relative;
  display: inline-block;
}
.wave::after {
  content: "";
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent, #ffd54f, transparent);
  animation: wave 2s infinite;
}
@keyframes wave {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

/* 响应式适配 - 与游戏介绍页保持一致 */
@media (max-width: 768px) {
  .video-item {
    width: 90%;
  }
  .section-title{
    font-size: 22px;
  }
  .video-title {
    font-size: 16px;
  }
  .video-cover {
    height: 160px;
  }
}
</style>
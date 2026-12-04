<template>
  <div class="game-page">
    <NavBar />
    <div class="section-title-wrapper">
      <h3 class="section-title">{{ video?.title }}</h3>
    </div>
    <p class="author">视频来源：{{ video?.author }}</p>
    <div class="video-container">
      <video 
        :src="video?.videoUrl" 
        class="game-video"
        controls 
        autoplay 
        muted
      ></video>
    </div>
    <div class="game-intro-section">
      <h3 class="section-title">视频简介</h3>
      <div class="intro-content">
        <p>{{ video?.desc }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { getVideoById } from '../VideoData';
import NavBar from '../components/NavBar.vue';

const route = useRoute()
const video = ref(null)

const fetchVideoData = (id) => {
  video.value = getVideoById(id)
}

// 初始加载 + 监听路由参数变化
fetchVideoData(route.params.id)
watch(
  () => route.params.id,
  (newId) => {
    fetchVideoData(newId)
  },
  { immediate: true }
)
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
  margin: 0 auto 10px;
  padding-top: 20px;
}
.section-title{ 
  color:#2c5f3a; 
  font-size:26px; 
  margin-bottom:15px; 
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
.author {
  width:98%;
  margin: 0 auto 20px;
  padding-left: 5px;
  color: #5a6b5c;
  font-size: 18px;
  font-family: "楷体";
}
.video-container{ 
  width:98%; 
  margin:0 auto 20px; 
}
.game-video{ 
  width:100%; 
  height:auto; 
  border-radius:18px; 
  box-shadow:0 6px 15px rgba(0,0,0,0.08); 
  border:3px solid #ffd54f;
  transition: all 0.3s ease;
}
.game-video:hover{
  box-shadow:0 8px 20px rgba(0,0,0,0.12);
  transform: scale(1.005);
}
.game-intro-section{ 
  width:80%; 
  margin: 0 auto;
  padding:35px 8%; 
  background:#fff9c4; 
  border-radius:18px; 
  box-shadow:0 4px 12px rgba(0,0,0,0.06);
}
.intro-content{ 
  color:#3a5d30; 
  line-height:1.8; 
  font-size:19px;
  font-family: "楷体";
}
.intro-content p{ 
  margin:15px 0; 
  background:#ffffff; 
  padding:12px 20px; 
  border-radius:15px; 
  display:inline-block; 
  box-shadow:0 3px 8px rgba(0,0,0,0.05);
  transition: all 0.2s ease;
  border-left: 4px solid transparent;
}
.intro-content p:hover{
  transform: translateY(-2px);
  box-shadow:0 5px 12px rgba(0,0,0,0.08);
  border-left-color: #ffd54f;
}

/* 响应式适配 - 与游戏介绍页保持一致 */
@media (max-width: 768px) {
  .video-container{
    width: 90%;
  }
  .game-intro-section{
    width: 100%;
    padding: 25px 5%;
  }
  .section-title{
    font-size: 22px;
  }
  .author {
    font-size: 16px;
  }
  .intro-content{
    font-size: 16px;
  }
  .game-video{
    border-width: 2px;
  }
}
</style>
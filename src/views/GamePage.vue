<template>
  <div class="game-page">
    <NavBar />
    <GameIntro
      title="游戏基本信息"
      gameName="桃源深处有人家"
      gameType="国风山水田园经营手游"
      onlineTime="2023年"
    >
      <p>《桃源深处有人家》以传统山水田园为背景，打造了一个远离尘嚣的世外桃源。在这里，你可以体验耕种、养殖、建造等田园生活，与各种可爱的萝卜山灵为伴，解锁温暖治愈的故事。</p>
    </GameIntro>

    <!-- 轮播 -->
    <el-carousel
      height="640px"
      :autoplay="true"
      :interval="3000"
      indicator-position="outside"
      class="carousel"
    >
      <el-carousel-item v-for="(item, index) in carouselImages" :key="index">
        <img
          :src="item"
          alt="轮播图"
          style="width:100%;height:100%;object-fit:cover;object-position:center;"
        />
      </el-carousel-item>
    </el-carousel>

    <!-- 宣传片 -->
    <div class="game-video-section">
      <h3 class="video-title">游戏宣传片</h3>
      <div class="video-container">
        <video
          controls
          poster="../assets/桃园封面.jpg"
          class="game-video"
        >
          <source :src="videoUrl" type="video/mp4">
        </video>
      </div>
    </div>

    <!-- 简介 -->
    <div class="game-intro-section">
      <h3 class="section-title">游戏简介</h3>
      <div class="intro-content">
        <p>☆《桃源深处有人家》是一款悠然治愈的国风山水田园经营手游。</p>
        <p>回到心中的故乡，远离尘世，过一份安静恬淡的小生活。在这里，有活泼淘气的妹妹陪伴在身边；有可爱神奇的萝卜山灵与你一同生活；有迷失在幻境中寻求解忧的灵魂；还有那居住在山下似曾相识的故人们……归来的人，终会发现最美的风景。</p>
        <p>耕作经营 —— 建设专属于你的世外桃源</p>
        <p>归园田居 —— 享受安静恬淡的山居生活</p>
        <p>古韵悠然 —— 品味青绿山水的国画画卷</p>
        <p>萌物陪伴 —— 邂逅性格迥异的可爱萝卜</p>
        <p>桃源一梦 —— 探索动人心弦的神秘故事</p>
        <p>☆在这里，你将伴随哥哥妹妹，一同回到童年的小茅屋；你可以和小萝卜们一起耕地种植，建设自己温馨的田园小家；也可以在清风明月下备一桌好菜，和村民们聊聊温暖的故事；在这里，你可以放下心中杂念，看山中花开花谢，品云间星月流转，洗去繁华与浮躁，偷得浮生半日闲，在恬淡悠然的山居生活中，重拾内心的那份安宁与平静。</p>
      </div>
    </div>

    <!-- 特色 -->
    <div class="game-feature-section">
      <h3 class="section-title">游戏特色</h3>
      <div class="feature-list">
        <div class="feature-item" v-for="(item, idx) in featureList" :key="idx">
          {{ item }}
        </div>
      </div>
    </div>

    <!-- 新增板块：桃源风物（占位，后续你替换图文） -->
    <div class="game-thing-section">
      <h3 class="section-title">桃源风物</h3>
      <div class="thing-list">
        <div class="thing-card" v-for="t in thingList" :key="t.name">
          <div class="thing-icon">🌾</div>
          <h4>{{ t.name }}</h4>
          <p>{{ t.desc }}</p>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import NavBar from '../components/NavBar.vue'
import GameIntro from '../components/GameIntro.vue'
import Footer from '../components/Footer.vue'
import videoUrl from '../assets/桃园宣传.mp4'
import img1 from '../assets/img6.jpg'
import img2 from '../assets/img2.jpg'
import img3 from '../assets/img3.jpg'
import img4 from '../assets/img7.jpg'

const carouselImages = ref([img1, img2, img3, img4])

const featureList = ref([
  "国风山水画风：青绿山水渲染田园场景，还原传统水墨意境",
  "治愈田园经营：耕种作物、养殖牲畜、搭建茅屋，打造专属世外桃源",
  "萝卜山灵互动：收集性格迥异的萝卜伙伴，解锁专属剧情与协助技能",
  "沉浸式剧情体验：探索村民故事与幻境谜题，解锁温暖治愈的主线脉络",
  "轻社交玩法：邀请好友参观家园，共享田园成果，无强制社交压力"
])

// 新增风物占位内容，后续自行替换
const thingList = ref([
  { name: "青禾稻田", desc: "春日播种，秋日收割，是桃源最基础的田园作物。" },
  { name: "山涧清泉", desc: "山间活水，清甜甘冽，灌溉良田，滋养万物。" },
  { name: "竹篱茅舍", desc: "简单质朴的居所，依山而建，藏着山居的温柔。" },
  { name: "漫山桃林", desc: "春日桃花盛放，落英缤纷，是桃源标志性景色。" }
])
</script>

<style scoped>
.game-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #fff9c4 0%, #d4f1e0 100%);
  padding: 0 15px 0;
  overflow-x: hidden;
  scroll-behavior: smooth;
}

.carousel {
  width: 94%;
  margin: 0 auto 28px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(44, 95, 58, 0.09);
  border: 2px solid #ffffff77;
}
.carousel:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 22px rgba(44, 95, 58, 0.13);
}

.game-video-section {
  width: 94%;
  margin: 0 auto 28px;
  padding: 32px 0;
  background: #d4f1e088;
  border-radius: 20px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
}
.video-title {
  text-align: center;
  color: #2c5f3a;
  font-size: 21px;
  margin-bottom: 24px;
  font-weight: 600;
  letter-spacing: 1px;
}
.video-container {
  width: 76%;
  margin: 0 auto;
}
.game-video {
  width: 100%;
  height: auto;
  border-radius: 18px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.07);
  border: 3px solid #ffd54f;
}

.game-intro-section {
  width: 90%;
  margin: 0 auto 28px;
  padding: 32px 6%;
  background: #fff9c4dd;
  border-radius: 20px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
}
.section-title {
  color: #2c5f3a;
  font-size: 24px;
  margin-bottom: 22px;
  padding-bottom: 10px;
  border-bottom: 3px solid #ffd54f;
  font-weight: 600;
  position: relative;
}
.section-title::after {
  content: "";
  position: absolute;
  bottom: -3px;
  left: 0;
  width: 10px;
  height: 10px;
  background: #ffd54f;
  transform: rotate(45deg);
}
.intro-content {
  color: #3a5d30;
  line-height: 1.85;
  font-size: 17px;
  font-family: "楷体", serif;
}
.intro-content p {
  margin: 14px 0;
  padding: 14px 20px;
  background: #ffffff;
  border-radius: 14px;
  box-shadow: 0 3px 7px rgba(0, 0, 0, 0.04);
  transition: 0.25s ease;
}
.intro-content p:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 12px rgba(0, 0, 0, 0.07);
  border-left: 4px solid #ffd54f;
}

.game-feature-section {
  width: 90%;
  margin: 0 auto 28px;
  padding: 32px 6%;
  background: linear-gradient(135deg, #fff0b3 0%, #e0f7e9 100%);
  border-radius: 20px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
}
.feature-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  font-family: "楷体", serif;
}
.feature-item {
  padding: 16px 20px;
  background: #fff;
  border-radius: 14px;
  color: #2c5f3a;
  font-size: 15px;
  font-weight: 600;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.04);
  transition: 0.3s ease;
}
.feature-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.08);
  background: #ffffff;
}

/* 新增桃源风物板块样式 */
.game-thing-section {
  width: 90%;
  margin: 0 auto 32px;
  padding: 32px 6%;
  background: #ffffffcc;
  border-radius: 20px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
}
.thing-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 20px;
}
.thing-card {
  padding: 24px 16px;
  background: #fff9c4;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.04);
  transition: 0.3s ease;
}
.thing-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 7px 16px rgba(44, 95, 58, 0.09);
}
.thing-icon {
  font-size: 42px;
  margin-bottom: 10px;
}
.thing-card h4 {
  color: #2c5f3a;
  font-size: 17px;
  margin: 6px 0;
}
.thing-card p {
  color: #55775f;
  font-size: 14px;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .carousel {
    width: 100%;
    height: auto !important;
  }
  .game-video-section,
  .game-intro-section,
  .game-feature-section,
  .game-thing-section {
    width: 100%;
    padding: 24px 5%;
  }
  .video-container {
    width: 92%;
  }
  .section-title {
    font-size: 21px;
  }
  .intro-content {
    font-size: 15px;
  }
  .thing-list {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>

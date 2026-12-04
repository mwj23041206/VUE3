<template>
  <div class="game-intro">
    <h3>{{ title }}</h3>
    <slot></slot>
    <div class="game-info">
      <p>游戏名称：{{ gameName }}</p>
      <p>游戏类型：{{ gameType }}</p>
      <p>上线时间：{{ onlineTime }}</p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: { type: String, default: "游戏介绍" },
  gameName: String,
  gameType: String,
  onlineTime: String
})
</script>

<style scoped>
.game-intro{ 
  margin:24px 0; 
  padding:28px 24px; 
  border:2px solid #a8e6cf; 
  border-radius:20px; 
  background:#fff9c4; 
  box-shadow:0 6px 15px rgba(0,0,0,0.08);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}
.game-intro::before{
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 100px;
  height: 100px;
  background: linear-gradient(45deg, rgba(255,255,255,0.2), transparent);
  border-radius: 0 20px 0 100%;
  z-index: 0;
}
.game-intro:hover{
  transform: translateY(-3px);
  box-shadow:0 8px 20px rgba(0,0,0,0.1);
  border-color: #95d5b2;
}
.game-intro h3{ 
  color:#2c5f3a; 
  font-size:22px; 
  margin-bottom:18px; 
  padding-bottom:10px; 
  border-bottom:2px solid #ffd54f;
  font-weight:700;
  letter-spacing:0.5px;
  position: relative;
  z-index: 1;
}
.game-intro h3::after{
  content: "";
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 10px;
  height: 10px;
  background: #ffd54f;
  transform: rotate(45deg);
}
.game-intro > p{ 
  line-height:2; 
  color:#3a4a3f; 
  font-size:15px;
  margin-bottom: 12px;
  position: relative;
  z-index: 1;
  text-align: justify;
}
.game-info{ 
  margin-top:20px; 
  padding-top:18px; 
  border-top:2px dashed #a8e6cf;
  position: relative;
  z-index: 1;
}
.game-info p{ 
  margin:10px 0; 
  font-size:14px; 
  color:#2c5f3a; 
  font-weight:600;
  padding-left: 12px;
  position: relative;
}
.game-info p::before{
  content: "✿";
  position: absolute;
  left: 0;
  top: 0;
  color: #ffd54f;
  font-size: 12px;
}
@media (max-width: 768px) {
  .game-intro{
    padding: 20px 18px;
    margin: 16px 0;
  }
  .game-intro h3{
    font-size: 20px;
  }
  .game-intro > p{
    font-size: 14px;
    line-height: 1.8;
  }
}
</style>
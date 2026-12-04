<template>
  <div class="building-card">
    <img 
      v-if="isUnlocked && building.img" 
      :src="building.img" 
      alt="建筑图片" 
      class="card-img"/>

    <div class="card-header">
      <h4>{{ building.name }}</h4>
      <span class="level-label" :class="levelClass">{{ building.level }}</span>
    </div>

    <p class="card-desc">{{ building.desc }}</p>
    <p>解锁条件：{{ building.unlock }}</p>
    <span class="unlock-tag" v-if="isUnlocked">已解锁</span>

  </div>
</template>

<script setup>
import { computed } from 'vue'

// 接收父组件传值
const props = defineProps({

  building: { 
    type: Object, 
    required: true,
    validator: (val) => {
      return 'name' in val && 'unlock' in val && 'level' in val
    }
  },
  // 是否解锁
  isUnlocked: { 
    type: Boolean, 
    default: false 
  }
})

// 根据等级计算样式类名
const levelClass = computed(() => {
  const level = props.building.level
  if (level === '甲级') return 'level-a'
  if (level === '乙级') return 'level-b'
  if (level === '丙级') return 'level-c'
  return ''
})
</script>

<style scoped>
.building-card {
  width: 310px;
  padding: 22px 20px;
  margin: 12px;
  border: 2px solid #a8e6cf;
  border-radius: 20px;
  background: linear-gradient(135deg, #fff9c4 0%, #f8f5e4 100%);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.building-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.12);
  border-color: #95d5b2;
}

.building-card::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 80px;
  height: 80px;
  background: linear-gradient(45deg, rgba(255, 255, 255, 0.2), transparent);
  border-radius: 0 20px 0 100%;
  z-index: 0;
}

.building-card > * {
  position: relative;
  z-index: 1;
}

.card-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 16px;
  border: 2px solid #a8e6cf;
  margin-bottom: 15px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.building-card:hover .card-img {
  transform: scale(1.02);
  border-color: #ffd54f;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
  padding-bottom: 8px;
  border-bottom: 1px dashed #ffd54f;
}

.building-card h4 {
  color: #2c5f3a;
  font-size: 19px;
  margin: 0;
  font-weight: 700;
  letter-spacing: 0.5px;
  font-family: "华文行楷";
}

.level-label {
  padding: 3px 10px;
  border-radius: 8px;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
}

.building-card:hover .level-label {
  transform: scale(1.05);
}

.level-a { background-color: #fff706; }
.level-b { background-color: #c859ff; }
.level-c { background-color: #38e1ff; }

.card-desc {
  font-family: "楷体";
  font-size: 15px;
  font-weight: bold;
  color: #000;
  line-height: 1.6;
  transition: all 0.2s ease;
}

.building-card p {
  color: #5a6b5c;
  font-size: 14px;
  margin: 10px 0;
  line-height: 1.6;
  transition: all 0.2s ease;
}

.building-card:hover p {
  color: #2c5f3a;
}

.unlock-tag {
  display: inline-block;
  margin-top: 15px;
  padding: 6px 15px;
  background: linear-gradient(90deg, #a8e6cf 0%, #95d5b2 100%);
  color: #2c5f3a;
  font-size: 12px;
  border-radius: 12px;
  font-weight: 700;
  box-shadow: 0 2px 4px rgba(168, 230, 207, 0.3);
  transition: all 0.3s ease;
}

.building-card:hover .unlock-tag {
  background: linear-gradient(90deg, #ffd54f 0%, #ffb74d 100%);
  color: #fff;
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .building-card {
    width: 100%;
    max-width: 310px;
    margin: 8px auto;
    padding: 20px 18px;
  }
  .card-img {
    height: 160px;
  }
}
</style>
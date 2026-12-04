<template>
  <div class="building-detail" v-if="currentBuilding">
    <h3 class="building-title">建筑介绍</h3>
    <div class="main-content">
      <div class="main-img-wrapper">
        <img :src="currentBuilding.mainImg" alt="建筑主图" class="main-img" />
        <div class="vertical-name">
          {{ currentBuilding.name }}
          <span class="level-tag" :class="currentLevelClass">{{ currentBuilding.level }}</span>
        </div>
      </div>

      <div class="right-text">
        <p class="quote">【{{ currentBuilding.quote }}】</p>
      </div>
    </div>
    <div class="related-section">
      <h4 class="related-title">相关建筑：</h4>
      <div class="related-list">
        <BuildingItem 
          v-for="item in relatedBuildings" 
          :key="item.id" 
          :building="item"
          :is-unlocked="true"  
        />

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import BuildingItem from '../components/BuildingItem.vue'

import xhlr from '../assets/buil/xhlr.jpg'
import kjdc from '../assets/buil/kjdc.jpg'
import hyft from '../assets/buil/hyft.jpg'
import jjyy from '../assets/buil/jjyy.jpg'
import qygm from '../assets/buil/qygm.jpg'
import hzdy from '../assets/buil/hzdy.jpg'
import tygc from '../assets/buil/tygc.jpg'
import lxb from '../assets/buil/lxb.jpg'
import yao from '../assets/buil/yao.jpg'
import yaoqiao from '../assets/buil/yaoqiao.jpg'
import yaojia from '../assets/buil/yaojia.jpg'
import zhaobi from '../assets/buil/zhaobi.jpg'
import huage from '../assets/buil/huage.jpg'
import qingdian from '../assets/buil/qingdian.jpg'
import jinzhi from '../assets/buil/jinzhi.jpg'
import gongdeng from '../assets/buil/gongdeng.jpg'
import caishen from '../assets/buil/caishen.jpg'
import gezhang from '../assets/buil/gezhang.jpg'
import fenshu from '../assets/buil/fenshu.jpg'
import guyuandeng from '../assets/buil/guyuandeng.jpg'
import lanshandeng from '../assets/buil/lanshandeng.jpg' 
import xuerong from '../assets/buil/xuerong.jpg'
import sifang from '../assets/buil/sifang.jpg'
import bogci from '../assets/buil/bogci.jpg'
import hengxiang from '../assets/buil/hengxiang.jpg'
import hulu from '../assets/buil/hulu.jpg'
import zhaixingge from '../assets/buil/zhaixingge.jpg'

const route = useRoute()

const buildingDetailList = ref([
  {
    id: 1,
    name: "薰华麓苒",
    level: "甲级",
    mainImg: xhlr,
    related: [101, 102, 103,104],
    quote: "云收清露筑华檐，林深亦可见华年。吉林特色双形态建筑。雪落凝成冰雕蘑菇，雪融化为暖色木屋。冰晶与暖木随季节流转，诠释北国特有的冰雪匠心与物产诗篇。" // 专属文案
  },
  {
    id: 2,
    name: "客聚灯察",
    level: "甲级",
    mainImg: kjdc,
    related: [105, 106, 107,108,109],
    quote: "文化遗产：福建土楼；福建永定土楼保留客家人聚族而居的传统，体现团结互助宗族理念，列入《世界遗产名录》，被誉为 “没有大门的中国客家博物馆”。" // 专属文案
  },
  {
    id: 3,
    name: "晴檐莳药",
    level: "甲级",
    mainImg: yao,
    related: [110, 111, 112,113,114],
    quote: "晴檐莳药春衫薄，疏风煮茗晚香清。养生：晴檐莳药；养生之道源远流长，根植于中医与哲学思想，强调 “天人合一” 与 “阴阳平衡”，旨在通过顺应自然、调和身心实现延年益寿。" // 专属文案
  },
  {
    id: 4,
    name: "琅环画阁",
    level: "甲级",
    mainImg: huage,
    related: [115, 116, 117,118],
    quote: "皇家宫殿：琅环画阁；与 “宫里的世界” 联动时，首次推出的甲等建筑。三十六宫连内苑，千秋万载几度春。筑绘琅环宫苑夕，斑驳黄叶千秋词。" // 专属文案
  },
  {
    id: 5,
    name: "财禄时绥",
    level: "甲级",
    mainImg: caishen,
    related: [119, 120, 121, 122], // 修复多余逗号
    quote: "财禄时绥添吉庆，福运绵长绕庭轩" // 专属文案
  }
])

// 原始相关建筑数据
const originalRelatedBuildings = [
  {
    id: 101,
    name: "寒芝渡玉",
    level: "乙级",
    img: hzdy,
    desc: "玉芝横东浦，霜客步寒英。遥望岚青翠，还渡一佳期。",
    unlock: "创物池所得",
   
  },
  {
    id: 102,
    name: "团茵阁簇",
    level: "乙级",
    img: tygc,
    desc: "草茵承清露，云冠沐月辉。簇簇生幽意，亭亭栖静深。",
    unlock: "创物池所得",
    
  },
  {
    id: 103,
    name: "雪茸憩所",
    level: "乙级",
    img: xuerong,
    desc: "群盖遮风雨，独坐纳清凉。往来皆闲客，坐看岁月长。",
    unlock: "[晴雪照林深] 山遇获取",
    
  },
   {
    id: 104,
    name: "鹿蹊冰~",
    level: "丙级",
    img: lxb,
    desc: "濯霜凝鹿迹，冰草绽玉英。",
    unlock: "创物池所得",
    
  },
  {
    id: 105,
    name: "憩南古木",
    level: "乙级",
    img: qygm,
    
    desc: "醒时观叶醉，寐时听风吟。日升三千回，犹见新苗出。",
    unlock: "限时卡池获取、常驻卡池获取",
    
  },
  {
    id: 106,
    name: "蕉涧一隅",
    level: "乙级",
    img: jjyy,
    desc: "偃卧如醉春，蕉叶挽晴阳。曲溪代行乐，花明潋滟芳。",
    unlock: "限时卡池获取、常驻卡池获取",
    
  },
  {
    id: 107,
    name: "四方檐下",
    level: "乙级",
    img: sifang,
    desc: "三堂两横围，百尺合家回。千秋岁月过，一方显楼魁。",
    unlock: "[蓝染一方天] 山遇获取",
   
  },
  {
    id: 108,
    name: "伯公祠~",
    level: "丙级",
    img: bogci,
    desc: "休道老夫无能，佑尔年稔岁成。",
    unlock: "[蓝染一方天] 山遇获取",
    
  },
  {
    id: 109,
    name: "和鸢方塘~",
    level: "丙级",
    img: hyft,
    desc: "碧水潋潋，草色茵茵。",
    unlock: "常驻卡池获取",
    
  },  {
    id: 110,
    name: "药尘衡香",
    level: "乙级",
    img: hengxiang,
    desc: "结庐人境外，研药青林中。香风遣暮鸟，静喧春山空。",
    unlock: "[撷药荷锄归] 山遇获取",
    
  },
  {
    id: 111,
    name: "独木溪桥",
    level: "乙级",
    img: yaoqiao,
    desc: "溪横独木桥，落叶雨霏微。时有相逢人，荷锄采药归。",
    
    
  },
  {
    id: 112,
    name: "悬壶瀑布~",
    level: "丙级",
    img: hulu,
    desc: "济世悬壶水，落落鸣石洞。",
    unlock: "[撷药荷锄归] 山遇获取",
    
  },
  {
    id: 113,
    name: "晒药架~",
    level: "丙级",
    img: yaojia,
    desc: "采药经年晒，闭门草木香。",
    unlock: "创物池所得",
    
  },
  {
    id: 114,
    name: "颐真照壁~",
    level: "丙级",
    img: zhaobi,
    desc: "凝神乎山岩之庭，颐真於逸谷之津。",
    unlock: "创物池所得",
    
  },
  {
    id: 115,
    name: "龙槛清殿",
    level: "乙级",
    img: qingdian,
    desc: "朝色才临檐，朱霞欲傍天。月探金窗隙，转裒别日前。",
    unlock: "限时卡池获取、常驻卡池获取",
    
  },
   {
    id: 116,
    name: "摘星阁",
    level: "乙级",
    img: zhaixingge,
    desc: "闲云日悠悠，星移几度秋。风暖鸟声碎，日高花影重。",
    unlock: "[映雪绘宫影] 山遇获取",
    
  },
  {
    id: 117,
    name: "金枝磐林",
    level: "乙级",
    img: jinzhi,
    desc: "河汉截天流，沉石锁清秋。日暖风抚叶，不入深宫中。",
    unlock: "限时卡池获取、常驻卡池获取",
    
  },
  {
    id: 118,
    name: "纹璃宫灯~",
    level: "丙级",
    img: gongdeng,
    desc: "纹刻千年石，璃光映古宫。",
    unlock: "限时卡池获取、常驻卡池获取",
   
  },
  {
    id: 119,
    name: "雨淋铃慢~",
    level: "乙级",
    img: gezhang,
    desc: "轻烟晚松风，月淡映摇光。闲坐铃廊下，微雨落花时。",
    unlock: "限时卡池获取",
   
  },
  {
    id: 120,
    name: "金缕碧桃~",
    level: "丙级",
    img: fenshu,
    desc: "碧桃花千树，吹落金缕枝。",
    unlock: "常驻卡池获取",
   
  },
  {
    id: 121,
    name: "故园灯~",
    level: "丙级",
    img: guyuandeng,
    desc: "屋舍小山村，灯明是故园。",
    unlock: "常驻卡池获取",
   
  },
  {
    id: 122,
    name: "岚山灯~",
    level: "丙级",
    img: lanshandeng,
    desc: "林月疏浮云，山灯照归路。",
    unlock: "常驻卡池获取",
   
  }
]

// 用于渲染的相关建筑
const relatedBuildings = ref([])
// 定义响应式变量，存储当前选中的建筑详情对象，初始值为nu
const currentBuilding = ref(null)

const currentLevelClass = computed(() => {
  // 如果当前建筑对象为空，直接返回空字符串
  if (!currentBuilding.value) return ''
  // 根据建筑等级（甲级/乙级/丙级）匹配对应的样式类
  switch(currentBuilding.value.level) {
    case '甲级':
      return 'level-a';
    case '乙级':
      return 'level-b';
    case '丙级':
      return 'level-c';
    default:
      return '';
  }
})
// 监听路由参数中的buildingId变化，更新当前建筑信息
watch(() => route.params.buildingId, (id) => {
  // 根据路由中的buildingId，从建筑详情列表中查找匹配的建筑对象（id需转数字匹配）
  currentBuilding.value = buildingDetailList.value.find(item => item.id === Number(id))
  if (currentBuilding.value) {
    // 筛选出当前建筑的关联建筑列表：
    // 从原始关联建筑列表中，过滤出id包含在当前建筑related数组中的项
    relatedBuildings.value = originalRelatedBuildings.filter(item => 
      currentBuilding.value.related.includes(item.id)
    )
  }
}, { immediate: true })
</script>

<style scoped>
.building-detail {
  color: #2c5f3a;
  padding: 30px 24px;
  background: linear-gradient(135deg, #fff9c4 0%, #f8f5e4 100%);
  border-radius: 20px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.08);
  margin: 10px 0;
}
.building-title {
  text-align: center;
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 30px;
  color: #2c5f3a;
  letter-spacing: 3px;
  padding-bottom: 12px;
  border-bottom: 3px solid #ffd54f;
  position: relative;
  font-family: "楷体";
}
.building-title::after {
  content: "";
  position: absolute;
  bottom: -3px;
  left: 50%;
  transform: translateX(-50%);
  width: 12px;
  height: 12px;
  background: #ffd54f;
  transform: translateX(-50%) rotate(45deg);
}
.main-content {
  display: flex;
  gap: 40px;
  align-items: center; 
  justify-content: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.main-img-wrapper {
  position: relative;
  width: 60%;
  min-width: 300px;
  transition: all 0.3s ease;
}
.main-img-wrapper:hover {
  transform: translateY(-5px);
}

.main-img {
  width: 100%;
  border-radius: 20px;
  border: 3px solid #ffd54f;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  transition: all 0.3s ease;
}
.main-img:hover {
  transform: scale(1.02);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
.vertical-name {
  writing-mode: vertical-rl;
  position: absolute;
  left: -130px;
  top: 50%;
  transform: translateY(-50%);
  
  font-size: 24px;
  font-weight: 600;
  color: #2c5f3a;
  background: #fff9c4;
  border: 2px solid #ffd54f;
  border-radius: 20px;
  padding: 20px 10px; 
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  letter-spacing: 3px;
  display: flex;
  flex-direction: column;
  gap: 15px; 
  align-items: center;
  transition: all 0.3s ease;
  font-family: "华文行楷";
}
.vertical-name:hover {
  background: #fff;
  border-color: #ffb74d;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}
.level-tag {
  padding: 4px 10px;
  border-radius: 8px;
  color: rgb(0, 0, 0);
  font-size: 15px;
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
}
.level-tag:hover {
  transform: scale(1.1);
}

.level-a {
  background-color: #ffee00;
}
.level-b {
  background-color: #b3e5fc;
}
.level-c {
  background-color: #c8e6c9;
}
.right-text {
  display: block;
  writing-mode: vertical-rl;
  font-size: 20px;
  line-height: 2; 
  letter-spacing: 3px;
  padding: 25px 15px;
  background: rgba(255, 249, 196, 0.8);
  border-radius: 12px;
  border: 2px solid #ffd54f;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  font-family: "楷体";
  min-height: 300px;
  display: flex;
  align-items: center;
}
.right-text:hover {
  background: rgba(255, 249, 196, 1);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-3px);
}
.related-section {
  margin-top: 50px;
  padding-top: 20px;
  border-top: 2px dashed #a8e6cf;
}
.related-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #2c5f3a;
  letter-spacing: 1px;
  position: relative;
  padding-left: 15px;
  font-family: "楷体";
}
.related-title::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 6px;
  height: 20px;
  background: #ffd54f;
  border-radius: 3px;
}
.related-list {
  display: flex;
  flex-wrap: wrap;
  gap: 25px;
  justify-content: center;
}
/* 响应式适配 - 小屏幕优化 */
@media (max-width: 992px) {
  .vertical-name {
    position: static;
    writing-mode: horizontal-tb;
    transform: none;
    margin-bottom: 15px;
    width: 100%;
    padding: 10px;
    flex-direction: row;
    justify-content: center;
  }
  .main-img-wrapper {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .right-text {
    writing-mode: horizontal-tb;
    min-height: auto;
    text-align: center;
    padding: 20px;
    margin-top: 20px;
  }
  .main-content {
    flex-direction: column;
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .building-detail {
    padding: 20px 15px;
  }
  .building-title {
    font-size: 24px;
  }
  .right-text {
    font-size: 16px;
    line-height: 2;
  }
  .related-title {
    font-size: 18px;
  }
}
</style>
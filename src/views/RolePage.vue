<template>
  <div class="role-page">
    <div class="title-wrapper">
      <span class="star-icon">⭐</span>
      <h1 class="page-title">角色图鉴</h1>
    </div>

    <div class="main-container">
      <div class="left-sidebar">
        <button class="add-role-btn" @click="addNewRole">新增角色</button>
        
        <div 
          class="role-item" 
          v-for="role in roleList" 
          :key="role.id"
          :class="{ active: activeRoleId === role.id }"
          @click="setActiveRole(role.id)"
        >
          <img :src="role.avatar" alt="角色头像" class="role-avatar" />
          <div class="role-basic">
            <p class="role-name">{{ role.name }} 
              <span v-if="likedRoles[role.id]" class="liked-marker">★</span>
            </p>
            <p class="role-info">{{ role.age }}岁 | {{ role.gender }}</p>
            <p class="role-type" v-if="role.type === 'main'">主要角色</p>
          </div>
        </div>
      </div>

      <div class="right-detail" v-if="currentRole">
        <div class="detail-card">
          <div class="detail-header">
            <img :src="currentRole.bigImg || currentRole.avatar" alt="角色大图" class="role-big-img" />
            
            <div class="info-wrapper">
              <h2 class="detail-name">{{ currentRole.name }}</h2>
              <div class="info-list">
                <div class="info-item">
                  <span class="info-label">性别:</span>
                  <span class="info-value">{{ currentRole.gender }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">生辰:</span>
                  <span class="info-value">{{ currentRole.birthday }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">年龄:</span>
                  <span class="info-value">{{ currentRole.age }}岁</span>
                </div>
                <div class="info-item">
                  <span class="info-label">身份:</span>
                  <span class="info-value">{{ currentRole.occupation }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">性格:</span>
                  <span class="info-value">{{ currentRole.personality }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">口头禅:</span>
                  <span class="info-value">{{ currentRole.ktc }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">类型:</span>
                  <span class="info-value">{{ currentRole.type === 'main' ? '主要角色' : '村民' }}</span>
                </div>
              </div>
              <div class="button-group">
                <button class="delete-role-btn" @click="deleteCurrentRole">删除角色</button>
                
                <button 
                  class="like-btn" 
                  @click="handleLike" 
                  :class="{ liked: isLiked }"
                >
                  {{ isLiked ? "已收藏" : "收藏角色" }}
                </button>

              </div>
            </div>
          </div>

          <div class="intro-section">
            <h3 class="intro-title">人物简介</h3>
            <p class="intro-content">{{ currentRole.intro }}</p>
          </div>

          <!-- 服装展示板块 - 仅对主要角色显示 -->
          <div class="costume-section" v-if="currentRole.type === 'main'">
            <h3 class="costume-title">角色服装</h3>
            <div class="costume-list">
              <div 
                class="costume-item" 
                v-for="costume in currentRole.costumes" 
                :key="costume.id"
              >
                <img :src="costume.imgUrl" alt="服装图片" class="costume-img" />
                <div class="costume-info">
                  <p class="costume-name">{{ costume.name }}</p>
                  <p class="costume-rank" :class="costume.rank">
                    {{ getRankText(costume.rank) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import xbBig from '../assets/小白.png'
import xbAvatar from '../assets/小白头像.png'
import fuguangBig from '../assets/扶光.jpg'
import taotaoBig from '../assets/淘淘.jpg'
import zjrBig from '../assets/朱敬儒.jpg'
import llBig from '../assets/lfl.jpg'
import taotaoAvatar from '../assets/淘淘头像.jpg'
import fuguangAvatar from '../assets/扶光头像.jpg'
import llAvatar from '../assets/图标1.jpg'
import yj from '../assets/taotao/yj.jpg'
import bw from '../assets/fuguang/bw.jpg'
import hh from '../assets/fuguang/hh.jpg'
import ry from '../assets/taotao/ry.jpg'
import xk from '../assets/llfz/xk.jpg'
import caishen from '../assets/fuguang/caishen.jpg'
import mingshu from '../assets/fuguang/mingshu.jpg'
import yishi from '../assets/fuguang/yishi.jpg'
import yushen from '../assets/taotao/yushen.jpg'
import shaon from '../assets/taotao/shaon.jpg'
import ruyi from '../assets/taotao/ruyi.jpg'
import lieshou from '../assets/fuguang/leishou.jpg'
import youying from '../assets/taotao/youying.jpg'
import tang from '../assets/llfz/tang.jpg'
import hongbao from '../assets/llfz/hongbao.jpg'
import song from '../assets/llfz/song.jpg'
import zhu from '../assets/llfz/zhu.jpg'
import lan from '../assets/llfz/lan.jpg'
import renshen from '../assets/llfz/renshen.jpg'
import fahuo from '../assets/llfz/fahuo.jpg'

import zjrAvatar from '../assets/zjr头像.png'
import ljqAvatar from '../assets/ljq头像.png'
import ljqBig from '../assets/ljq.jpg'
import hlAvatar from '../assets/hl头像.png'
import hlBig from '../assets/hl.jpg'
import xhtAvatar from '../assets/xht头像.jpg'
import xhtBig from '../assets/xht.jpg'
import yjAvatar from '../assets/yujtx.png'
import yjBig from '../assets/yuj.jpg'
import mdwAvatar from '../assets/mdwtx.png'
import mdwBig from '../assets/mdw.jpg'
import gsbsAvatar from '../assets/gsbstx.png'
import gsbsBig from '../assets/gsbs.jpg'
import lyaAvatar from '../assets/lyatx.png'
import lyaBig from '../assets/lya.jpg'

// 角色数据
const roleList = ref([
  {
    id: 1,
    name: "扶光",
    type: "main",
    birthday:"五月十五日",
    age: 15,
    gender: "男",
    occupation: "半山小院主人",
    personality: "乐于助人",
    avatar: fuguangAvatar,
    bigImg: fuguangBig,
    ktc:"嗯嗯..",
    intro: "扶光是半山小院的主人，与萝萝山有着特殊的羁绊，身为解念人，善于共情却不擅长拒绝，有时会使自己陷入两年，唯一的梦想就是和妹妹还有小萝卜们一起好好生活。",
    costumes: [
      { id: 101, name: "梨园霸王", imgUrl: bw, rank: 'A' },
      { id: 102, name: "红狐少年", imgUrl: hh, rank: 'A' },
      { id: 103, name: "锦衣财神", imgUrl: caishen, rank: 'A' },
      { id: 104, name: "寻境明姝", imgUrl: mingshu, rank: 'B' },
      { id: 105, name: "云游医师", imgUrl: yishi, rank: 'B' },
      { id: 106, name: "雪原猎手", imgUrl: lieshou, rank: 'B' }
    ]
  },
  {
    id: 2,
    name: "陶陶",
    type: "main",
    birthday:"三月初三",
    age: 6,
    gender: "女",
    occupation: "小朋友",
    personality: "活泼可爱",
    avatar: taotaoAvatar,
    bigImg: taotaoBig,
    ktc:"哥哥..",
    intro: "陶陶人如其名，是个十足的乐天派，粗神经，爱吃甜食，常受牙疼困扰，跟着哥哥回到山间祖宅后，成为了名副其实的萝萝山之王。",
    costumes: [
      { id: 201, name: "萋苑虞姬", imgUrl: yj, rank: 'A' },
      {id:202,name:"绒鸭少女",imgUrl:ry,rank:'A'},
      { id: 203, name: "承曦羽神", imgUrl: yushen, rank: 'A' },
      { id: 204, name: "如饴少女", imgUrl: ruyi, rank: 'B' },
      { id: 205, name: "采药少女", imgUrl: shaon, rank: 'B' },
      { id: 206, name: "冬原游引", imgUrl: youying, rank: 'B' },
    ]
  },
  {
    id: 3,
    name: "萝福来",
    type: "main", 
    birthday:"三月二十日",
    age: 2,
    gender: "无属性",
    occupation: "小萝卜",
    personality: "活泼",
    avatar: llAvatar,
    bigImg: llBig,
    ktc:"嘿嘿~好吃！",
    intro: "贪玩贪吃，有的毛手毛脚，略笨拙喜欢好看的人与物，俗称颜控，不太会处理冲突事件，常因劝架被误伤。",
    costumes: [
      { id: 301, name: "瑞冬雪客", imgUrl: xk, rank: 'A' },
      { id: 302, name: "慧梦圣僧", imgUrl: tang, rank: 'A' },
      { id: 303, name: "红包拿来萝", imgUrl: hongbao, rank: 'A' },
      { id: 304, name: "松栗山栖", imgUrl: song, rank: 'A' },
      { id: 305, name: "天蓬八戒", imgUrl: zhu, rank: 'B' },
      { id: 306, name: "素蕊挪蓝", imgUrl: lan, rank: 'B' },
      { id: 307, name: "要发火萝", imgUrl: fahuo, rank: 'C' },
      { id: 308, name: "人参刺客萝", imgUrl: renshen, rank: 'C' }
    ]
  },
  {
    id: 4,
    name: "朗见秋",
    type: "villager", 
    birthday:"十一月十四日",
    age: 30,
    gender: "女",
    occupation: "夫人",
    personality: "热情爽朗，喜欢聊天",
    avatar: ljqAvatar,
    bigImg: ljqBig,
    ktc:"我们打个赌...",
    intro: "她跟所有邻居都爱开玩笑，远远的就能听见她的声音，她关心所有人，和桃源村的邻居们就像家人一样。男女老幼大小事情她都知道，一是她消息灵通，二是所有人都愿意跟她说。",
  },
  {
    id: 5,
    name: "货郎",
    type: "villager", 
    birthday:"一月初十",
    age: 34,
    gender: "男",
    occupation: "赶集卖货",
    personality: "随和，乐于助人",
    avatar: hlAvatar,
    bigImg: hlBig,
    ktc:"我只是一个货郎...",
    intro: "没有人知道他在山里住了多久，他是什么时候来到这里，都是一个谜团。但是，他有种让人“莫名信任”的能力。山里的邻居们有了困难，都会第一时间想到他，他也总有办法解决。",
  },
  {
    id: 6,
    name: "小海棠",
    type: "villager", 
    birthday:"九月初八",
    age: 18,
    gender: "女",
    occupation: "姑娘",
    personality: "活泼开朗充满好奇心",
    avatar: xhtAvatar,
    bigImg: xhtBig,
    ktc:"哇啊...你看...",
    intro: "喜欢听怪谈的少女，热衷于各种怪谈，喜欢去发生怪谈的地方探险，比如狗总是盯着房间一个角落，半夜对着空旷无人的角落叫，最后发现是老鼠在那里打洞了。",
  },
  {
    id: 7,
    name: "玉瑾",
    type: "villager", 
    birthday:"八月十二",
    age: 21,
    gender: "男",
    occupation: "琴师",
    personality: "沉稳内敛",
    avatar: yjAvatar,
    bigImg: yjBig,
    ktc:"你的脸有些熟悉……",
    intro: "一个有着严重脸盲的琴师，因为日常认错人，反而养成了一副波澜不惊的性子，但人多的环境还是会让他感到疲惫，更偏爱山野清幽之地。",
  },
  {
    id: 8,
    name: "马大卫",
    type: "villager", 
    birthday:"三月十二",
    age: 24,
    gender: "男",
    occupation: "武夫",
    personality: "热心肠善良",
    avatar: mdwAvatar,
    bigImg: mdwBig,
    ktc:"公孙常胜，你过来……",
    intro: "公孙不胜的老相识，天天被公孙不胜挑刺也不会生气的大块头。一个我行我素、喜欢打拳和斗蛐蛐的练家子，却也是一个喜欢小动物、经常帮村里人干活的热心肠。",
  },
  {
    id: 9,
    name: "公孙不胜",
    type: "villager", 
    birthday:"十月廿五",
    age: 23,
    gender: "男",
    occupation: "商人",
    personality: "倔强，乐于助人",
    avatar: gsbsAvatar,
    bigImg: gsbsBig,
    ktc:"失算…… 了……",
    intro: "货郎从西域捡到的孤儿，还在襁褓的时候就被带回了萝萝村，与春香、马大卫一同长大，出航也是在寻找自己身世的过程。倔强、不服输的他每天都在计算着怎么打败马大卫。",
  },
  {
    id: 10,
    name: "朗永安",
    type: "villager", 
    birthday:"五月十九",
    age: 5,
    gender: "男",
    occupation: "小孩子",
    personality: "内向聪明",
    avatar: lyaAvatar,
    bigImg: lyaBig,
    ktc:"你你你你…… 好……",
    intro: "他是个敏感聪明的小男孩，说话容易着急，才有点小结巴的。他最大的希望是在这里有个朋友。以前他也看到过萝卜人，他超级喜欢却不知道怎么交朋友，所以他常常会跑到萝萝山上来。",
  },
  {
    id: 11,
    name: "朱敬儒",
    type: "villager", 
    birthday:"四月初六",
    age: 36,
    gender: "男",
    occupation: "夫子",
    personality: "老学究",
    avatar: zjrAvatar,
    bigImg: zjrBig,
    ktc:"子曰，今日不宜干活...",
    intro: "一个穷酸秀才,偶尔会帮不识字的村民写信，总爱说一些云里雾里的话。他的仕途不顺，喜欢躺平晒太阳，抱着逃避可耻但有用的心态，天天混日子。",
  },
])

// 当前角色ID
const activeRoleId = ref(1)
// 计算当前角色
const currentRole = computed(() => {
  return roleList.value.find(role => role.id === activeRoleId.value) || null
})
// 收藏状态管理：从localStorage读取本地保存的收藏数据
const initLiked = localStorage.getItem('likedRoles')
const likedRoles = ref(initLiked ? JSON.parse(initLiked) : {})

// 当前角色收藏状态
const isLiked = computed(() => {
  return currentRole.value ? !!likedRoles.value[currentRole.value.id] : false
})

// 处理收藏切换，操作完成立刻保存到localStorage
const handleLike = () => {
  if (!currentRole.value) return
  const roleId = currentRole.value.id
  likedRoles.value[roleId] = !likedRoles.value[roleId]
  // 将最新收藏状态写入浏览器本地存储
  localStorage.setItem('likedRoles', JSON.stringify(likedRoles.value))
}

// 监听角色删除，同步清理收藏状态，清理后更新本地存储
watch(roleList, (newList) => {
  const remainingIds = newList.map(role => role.id)
  Object.keys(likedRoles.value).forEach(id => {
    if (!remainingIds.includes(Number(id))) {
      delete likedRoles.value[id]
    }
  })
  // 删除无效收藏后同步更新localStorage
  localStorage.setItem('likedRoles', JSON.stringify(likedRoles.value))
}, { deep: true })


// 评级显示（A=SSR，B=SR，C=R）
const getRankText = (rank) => {
  const rankMap = {
    'A': 'SSR',
    'B': 'SR',
    'C': 'R'
  }
  return rankMap[rank] || '未知'
}
// 切换角色
const setActiveRole = (id) => {
  activeRoleId.value = id
}
// 新增角色（村民）
const addNewRole = () => {
  const newId = roleList.value.length > 0 
    ? Math.max(...roleList.value.map(r => r.id)) + 1 
    : 1
  
  roleList.value.push({
    id: newId,
    name: "小白",
    type: "villager",
    birthday:"五月初五", // 村民角色
    age: 2,
    gender: "未知",
    occupation: "鸭子（宠物朋友）",
    personality: "活泼",
    avatar: xbAvatar,
    bigImg: xbBig,
    ktc:"咯！咯咯咯咯咯咯！",
    intro: "一只背着包裹，突然出现在萝萝村的大白鹅...，爱吃糕点和花草，不吃鱼，擅长捕鱼和打架，喜欢逛集市买糕点，虽然没人知道它的钱从哪里来。",
  })
  activeRoleId.value = newId
}
// 删除当前角色
const deleteCurrentRole = () => {
  if (!currentRole.value) return
  
  if (confirm(`确定删除【${currentRole.value.name}】吗？`)) {
    roleList.value = roleList.value.filter(role => role.id !== currentRole.value.id)
    activeRoleId.value = roleList.value.length > 0 ? roleList.value[0].id : null
  }
}
</script>

<style scoped>
* { 
  margin:0; 
  padding:0; 
  box-sizing:border-box; 
  font-family:"Quicksand","Microsoft YaHei",sans-serif; 
}
.role-page{ 
  background: linear-gradient(135deg, #fff9c4 0%, #d4f1e0 100%); 
  min-height:100vh; 
  padding:20px 40px; 
  overflow-x: hidden;
}
.title-wrapper{ 
  text-align:center; 
  margin-bottom:30px; 
  position:relative; 
}
.star-icon{ 
  position:absolute; 
  left:calc(50% - 120px); 
  top:50%; 
  transform:translateY(-50%); 
  font-size:28px; 
  color:#ffd54f; 
  text-shadow:0 0 6px #fff9c4; 
  transition: all 0.3s ease;
}
.title-wrapper:hover .star-icon{
  transform: translateY(-50%) scale(1.1);
}
.page-title{ 
  color:#2c5f3a; 
  font-size:32px; 
  font-weight:700; 
  letter-spacing:2px; 
  text-shadow:1px 1px 3px rgba(255,249,196,0.8); 
  position: relative;
  display: inline-block;
}
.page-title::after{
  content: "";
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 3px;
  background: #ffd54f;
  border-radius: 3px;
}
.main-container{ 
  display:flex; 
  gap:30px; 
  max-width:1200px; 
  margin:0 auto; 
}
.left-sidebar{ 
  width:280px; 
  display:flex; 
  flex-direction:column; 
  gap:15px; 
}
.add-role-btn{ 
  background:#a8e6cf; 
  color:#2c5f3a; 
  border:none; 
  border-radius:12px; 
  padding:10px 16px; 
  font-size:14px; 
  font-weight:700; 
  cursor:pointer; 
  transition:all .3s ease;
  box-shadow:0 2px 6px rgba(168, 230, 207, 0.3);
}
.add-role-btn:hover{ 
  background:#ffd54f; 
  transform: translateY(-2px);
  box-shadow:0 4px 8px rgba(255, 213, 79, 0.4);
}
.role-item{ 
  display:flex; 
  align-items:center; 
  gap:12px; 
  padding:12px 15px; 
  background:#fff; 
  border-radius:12px; 
  cursor:pointer; 
  transition:all .3s ease; 
  border-left:4px solid transparent; 
  box-shadow:0 2px 6px rgba(0,0,0,0.05);
}
.role-item.active{ 
  background:#d4f1e0; 
  border-left-color:#ffd54f; 
  box-shadow:0 3px 8px rgba(212, 241, 224, 0.4);
}
.role-item:hover{ 
  background:#fff9c4; 
  transform: translateY(-2px);
  box-shadow:0 4px 8px rgba(255, 249, 196, 0.3);
}
.role-type{ 
  font-size:11px; 
  color:#ff9800; 
  background:#fff3e0; 
  padding:2px 6px; 
  border-radius:4px; 
  width:fit-content; 
  font-weight:600; 
  box-shadow:0 1px 2px rgba(255, 152, 0, 0.1);
}
.role-avatar{ 
  width:40px; 
  height:40px; 
  border-radius:8px; 
  object-fit:cover; 
  border:2px solid #a8e6cf; 
  transition:all .2s ease;
}
.role-item:hover .role-avatar{
  border-color:#ffd54f;
  transform: scale(1.05);
}
.role-basic{ 
  display:flex; 
  flex-direction:column; 
  gap:2px; 
}
.role-name{ 
  font-size:15px; 
  font-weight:700; 
  color:#2c5f3a; 
}
.liked-marker{ 
  color:#ffd54f; 
  margin-left:5px; 
  text-shadow:0 0 2px #ff9800;
}
.role-info{ 
  font-size:12px; 
  color:#5a6b5c; 
}
.right-detail{ 
  flex:1; 
  background:#fff; 
  border-radius:18px; 
  padding:25px; 
  box-shadow:0 4px 15px rgba(0,0,0,0.08); 
  border:2px solid #ffd54f;
  transition: all 0.3s ease;
}
.right-detail:hover{
  box-shadow:0 6px 20px rgba(0,0,0,0.1);
}
.detail-card{ 
  display:flex; 
  flex-direction:column; 
  gap:30px; 
}
.detail-header{ 
  display:flex; 
  gap:25px; 
  align-items:flex-start; 
}
.role-big-img{ 
  width:220px; 
  height:300px; 
  border-radius:15px; 
  border:3px solid #ffd54f; 
  box-shadow:0 6px 12px rgba(0,0,0,0.1); 
  object-fit: contain;
  transition: all 0.3s ease;
}
.role-big-img:hover{
  transform: scale(1.02);
  box-shadow:0 8px 16px rgba(0,0,0,0.15);
}
.info-wrapper{ 
  display:flex; 
  flex-direction:column; 
  gap:18px; 
  flex:1; 
}
.detail-name{ 
  font-size:24px; 
  font-weight:700; 
  color:#2c5f3a; 
  padding-bottom:8px; 
  border-bottom:2px solid #ffd54f; 
  position: relative;
}
.detail-name::after{
  content: "";
  position: absolute;
  bottom: -2px;
  right: 0;
  width: 20px;
  height: 2px;
  background: #2c5f3a;
}
.info-list{ 
  display:flex; 
  flex-direction:column; 
  gap:12px; 
}
.info-item{ 
  display:flex; 
  align-items:center; 
  gap:10px; 
  padding:5px 0;
}
.info-label{ 
  font-size:15px; 
  color:#4a5568; 
  font-weight:600; 
  width:60px; 
}
.info-value{ 
  font-size:15px; 
  color:#2c5f3a; 
  font-weight:600; 
}
.button-group{ 
  display:flex; 
  gap:10px; 
  margin-top:10px; 
}
.delete-role-btn{ 
  background:#ffb74d; 
  color:#fff; 
  border:none; 
  border-radius:12px; 
  padding:8px 12px; 
  font-size:14px; 
  cursor:pointer; 
  width:100px; 
  transition:all .3s ease; 
  font-weight:600; 
  box-shadow:0 2px 4px rgba(255, 183, 77, 0.3);
}
.delete-role-btn:hover{ 
  background:#ff9800; 
  transform: translateY(-2px);
  box-shadow:0 3px 6px rgba(255, 152, 0, 0.4);
}
.like-btn{ 
  background:#a8e6cf; 
  color:#2c5f3a; 
  border:none; 
  border-radius:12px; 
  padding:8px 12px; 
  font-size:14px; 
  cursor:pointer; 
  width:100px; 
  transition:all .3s ease; 
  font-weight:600; 
  box-shadow:0 2px 4px rgba(168, 230, 207, 0.3);
}
.like-btn.liked{ 
  background:#ffb74d; 
  color:#fff; 
}
.like-btn:not(.liked):hover{ 
  background:#ffd54f; 
  transform: translateY(-2px);
  box-shadow:0 3px 6px rgba(255, 213, 79, 0.4);
}
.intro-section{ 
  margin-top:15px; 
  padding-top:20px; 
  border-top:2px dashed #a8e6cf; 
}
.intro-title{ 
  font-size:18px; 
  font-weight:700; 
  color:#2c5f3a; 
  margin-bottom:12px; 
  position: relative;
  padding-left: 10px;
}
.intro-title::before{
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 18px;
  background: #ffd54f;
  border-radius: 2px;
}
.intro-content{ 
  font-size:14px; 
  line-height:1.8; 
  color:#4a5568; 
  text-align:justify; 
  background:#fff9c4; 
  padding:15px; 
  border-radius:15px; 
  box-shadow:0 2px 6px rgba(0,0,0,0.05);
  transition: all 0.2s ease;
}
.intro-content:hover{
  box-shadow:0 4px 10px rgba(0,0,0,0.08);
}
.costume-section{ 
  margin-top:15px; 
  padding-top:20px; 
  border-top:2px dashed #a8e6cf; 
}
.costume-title{ 
  font-size:18px; 
  font-weight:700; 
  color:#2c5f3a; 
  margin-bottom:15px; 
  position: relative;
  padding-left: 10px;
}
.costume-title::before{
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 18px;
  background: #ffd54f;
  border-radius: 2px;
}
.costume-list{ 
  display:flex; 
  gap:20px; 
  flex-wrap:wrap; 
}
.costume-item{ 
  display:flex; 
  flex-direction:column; 
  align-items:center; 
  gap:8px; 
  width:120px; 
  transition:all .3s ease; 
  padding:8px; 
  border-radius:12px;
}
.costume-item:hover{
  transform: translateY(-5px);
  background: #fff9c4;
  box-shadow:0 4px 8px rgba(255, 249, 196, 0.3);
}
.costume-img{ 
  width:120px; 
  height:120px; 
  object-fit:contain; 
  border-radius:12px; 
  border:2px solid #a8e6cf; 
  box-shadow:0 2px 6px rgba(0,0,0,0.05);
  transition:all .2s ease;
}
.costume-item:hover .costume-img{
  border-color:#ffd54f;
  box-shadow:0 4px 8px rgba(255, 213, 79, 0.2);
}
.costume-name{ 
  font-size:13px; 
  color:#2c5f3a; 
  font-weight:600; 
  text-align:center;
}
.costume-rank{
  text-align:center; 
  font-size:11px; 
  font-weight:700; 
  padding:2px 6px; 
  border-radius:4px; 
  color:#000000; 
  box-shadow:0 1px 2px rgba(0,0,0,0.1);
}
.costume-rank.A{ background:#ffea00; }
.costume-rank.B{ background:#f948ff; }
.costume-rank.C{ background:#2beaff; }
/* 响应式适配 - 优化移动端显示 */
@media (max-width:768px){ 
  .main-container{ flex-direction:column; } 
  .left-sidebar{ width:100%; } 
  .detail-header{ flex-direction:column; align-items:center; } 
  .role-big-img{ width:180px; height:240px; } 
  .info-wrapper{ width:100%; } 
  .role-page{ padding:20px 20px; }
}
</style>
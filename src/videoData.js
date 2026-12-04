import ll from './assets/shipin/萝萝山上的故事.mp4'
import yanli from './assets/shipin/燕梨.mp4'
import heji from './assets/shipin/故事合集.mp4'
import yitian from './assets/shipin/一天.mp4'
import mei from './assets/shipin/你的美.mp4'
import tan from './assets/shipin/燕昙.mp4'
import lls from './assets/shipin/萝萝山.jpg'
import yanlil from './assets/shipin/燕梨.jpg'
import hejij from './assets/shipin/故事.jpg'
import yit from './assets/shipin/一天.jpg'
import mei1 from './assets/shipin/你的美.jpg'
import ytan from './assets/shipin/燕昙.jpg'

export const videoList = [
  {
    id: 1,
    title: "扶光的独白",
    author: "舒克大魔王",
    cover: lls,
    desc: "以扶光的第一视角打开《桃源深处有人家》",
    videoUrl: ll
  },
  {
    id: 2,
    title: "阿梨与砚昙",
    author: "@报告萝萝大王",
    cover: yanlil,
    desc: "一入宫门深似海 || 可是砚昙姐姐，我已经回不去江南了。你不在，宫里的夜那么长，那么冷。",
    videoUrl: yanli
  },
  {
    id: 3,
    title: "桃源故事合集",
    author: "橘子在桃源",
    cover: hejij,
    desc: "后会难期的桃源故事，哪个最触动你心？南有乔木:周瑜和小乔，宫烟故梦:砚梨与怀襄，结 梦:陆游与妙妙，歧路之畔:小白与骆宾王，迢迢断桥:许仙与白娘子",
    videoUrl: heji
  },
    {
    id: 4,
    title: "扶光与陶陶的一天",
    author: "楼紫",
    cover: yit,
    desc: "自制ai短剧，扶光与陶陶在夏日里平常但幸福的一天",
    videoUrl: yitian
  },
    {
    id: 5,
    title: "《我想要占据你》",
    author: "橘子在桃源",
    cover: mei1,
    desc: "桃源版《我想要占据你》村民倾情演出",
    videoUrl: mei
  },
    {
    id: 6,
    title: "砚昙的故事",
    author: "橘子在桃源",
    cover: ytan,
    desc: "这是深宫高墙下，两个女孩相互依偎，双向救赎的故事！",
    videoUrl: tan
  }
]

export const getVideoById = (id) => {
  return videoList.find(video => video.id === Number(id))
}
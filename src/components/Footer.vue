<template>
  <footer class="footer">
    <div class="footer-content">
      <p>主题：桃源深处有人家| 出处：2307460102 毛文静</p>
      <p>页面仅做为期末作品</p>
    </div>
  </footer>
</template>

<style scoped>
.footer{ 
  background: linear-gradient(90deg, #d3cb86 0%, #e0d990 100%); 
  border-top:3px solid #efbf1e; 
  padding:20px 0; 
  margin-top:auto;
  border-radius: 16px 16px 0 0;
  box-shadow:0 -4px 12px rgba(0,0,0,0.08);
  position: relative;
  overflow: hidden;
}
.footer::before{
  content: "";
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
  height: 6px;
  background: linear-gradient(90deg, transparent, #efbf1e, transparent);
  border-radius: 3px;
}
.footer-content{ 
  text-align:center; 
  color:#4a4628; 
  font-size:18px; 
  line-height:1.8; 
  font-weight:700; 
  font-family: "楷体";
  padding: 10px 20px;
  position: relative;
  z-index: 1;
}
.footer-content p{
  margin: 8px 0;
  transition: all 0.3s ease;
  position: relative;
  display: inline-block;
  padding: 4px 12px;
  border-radius: 8px;
}
.footer-content p:hover{
  background: rgba(255,255,255,0.2);
  transform: translateY(-2px);
  text-shadow: 0 1px 2px rgba(0,0,0,0.1);
}
@media (max-width: 768px) {
  .footer-content{
    font-size: 16px;
    line-height: 1.6;
  }
  .footer{
    padding: 15px 0;
  }
}
</style>
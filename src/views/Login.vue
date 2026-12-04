<template>
  <div class="login-container">
    <div class="login-card">
      <h2 class="login-title">“桃源深处有人家”游戏介绍 - 账号登录</h2>
      <div class="login-form">
        <div class="form-item">
          <label class="form-label">用户名：</label>
          <input v-model="username" type="text" placeholder="请输入用户名" class="form-input" />
        </div>
        <div class="form-item">
          <label class="form-label">密码：</label>
          <input v-model="password" type="password" placeholder="请输入密码" class="form-input" />
        </div>
        <button @click="handleLogin" class="login-btn">登录</button>
        <p class="error-tip" v-show="errorMsg">{{ errorMsg }}</p>
        <div class="register-link">
          没有账号？<span @click="goRegister">去注册</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
// 修复github预览
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
const username = ref('')
const password = ref('')
const errorMsg = ref('')
const router = useRouter()
const goRegister = () => {
  router.push('/register')
}
const handleLogin = () => {
  let userList = JSON.parse(localStorage.getItem('userList') || '[]')
  const adminUser = {username:'mwj',password:'2307460102'}
  const targetUser = userList.find(item=>item.username === username.value && item.password === password.value)
  const isAdmin = username.value === adminUser.username && password.value === adminUser.password
  if(!targetUser && !isAdmin){
    errorMsg.value = '账户或密码错误！'
    return
  }
  localStorage.setItem('isLogin', 'true')
  localStorage.setItem('loginUser', username.value)
  ElMessage.success({
    message: '欢迎进入游戏介绍页！',
    duration: 5000
  })
  router.push('/game')
}
</script>
<style scoped>
.login-container{
  width:100vw;height:100vh;
  display:flex;
  align-items:center;justify-content:center;
  background: linear-gradient(135deg,#f8ffdc 0%,#d4ffde 100%);
  font-family: "Comic Sans MS","微软雅黑",sans-serif;
}
.login-card{
  width:500px;
  padding:45px 40px;
  background:#fff;
  border-radius:30px;
  box-shadow:0 15px 40px rgba(180,255,160,.3);
  animation:float 3s ease-in-out infinite;
}
@keyframes float{
  0%,100%{transform:translateY(0);}
  50%{transform:translateY(-10px);}
}
.login-title{
  text-align:center;
  font-size:26px;
  color:#7cb342;
  margin-bottom:32px;
  letter-spacing:1px;
}
.login-form{ margin-top:10px; }
.form-item{
  margin-bottom:24px;
  display:flex;
  align-items:center;
}
.form-label{
  width:85px;
  text-align:right;
  margin-right:14px;
  font-size:15px;
  color:#7cb342;
  flex-shrink:0;
}
.form-input{
  flex:1;
  height:44px;
  padding:0 16px;
  border:2px solid #dcf5c7;
  border-radius:22px;
  background:#fafff4;
  outline:none;
  font-size:14px;
  transition:.2s;
}
.form-input:focus{ border-color:#b2e075; }
.error-tip{
  display:block;
  margin-left:99px;
  margin-top:6px;
  font-size:13px;
  color:#ff4d4d;
}
.login-btn{
  width:100%;
  height:48px;
  border:none;
  border-radius:24px;
  background: linear-gradient(90deg,#e8ff99 0%,#b6f5c8 100%);
  color:#4e7d2d;
  font-size:16px;
  font-weight:bold;
  cursor:pointer;
  box-shadow:0 4px 15px rgba(180,255,160,.4);
  transition:.3s;
}
.login-btn:hover{
  transform:translateY(-3px);
  box-shadow:0 6px 20px rgba(180,255,160,.6);
}
.register-link{
  text-align:center;
  margin-top:18px;
  font-size:14px;
  color:#666;
}
.register-link span{
  color:#7cb342;
  cursor:pointer;
}
.register-link span:hover{
  text-decoration:underline;
}
</style>

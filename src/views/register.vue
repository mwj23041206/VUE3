<template>
  <div class="login-container">
    <div class="login-card">
      <h2 class="login-title">“桃源深处有人家”游戏介绍-账号注册</h2>
      <div class="login-form">
        <div class="form-item">
          <label class="form-label">用户名：</label>
          <input v-model="regUser" type="text" placeholder="请设置用户名" class="form-input" />
        </div>
        <div class="form-item">
          <label class="form-label">密码：</label>
          <input v-model="regPwd" type="password" placeholder="请设置密码" class="form-input" />
        </div>
        <div class="form-item">
          <label class="form-label">确认密码：</label>
          <input v-model="regPwd2" type="password" placeholder="再次输入密码" class="form-input" />
        </div>
        <button @click="handleRegister" class="login-btn">注册</button>
        <p class="error-tip" v-show="regErr">{{ regErr }}</p>
        <div class="register-link">
          已有账号？<span @click="goLogin">返回登录</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import {ref} from 'vue'
import {useRouter} from 'vue-router'
import {ElMessage} from 'element-plus'
const regUser = ref('')
const regPwd = ref('')
const regPwd2 = ref('')
const regErr = ref('')
const router = useRouter()
const handleRegister = ()=>{
  regErr.value = ''
  if(!regUser.value || !regPwd.value || !regPwd2.value){
    regErr.value = '请填写完整信息'
    return
  }
  if(regPwd.value !== regPwd2.value){
    regErr.value = '两次输入密码不一致'
    return
  }
  // 本地存储用户列表
  let userList = JSON.parse(localStorage.getItem('userList') || '[]')
  const exist = userList.some(item=>item.username === regUser.value)
  if(exist){
    regErr.value = '该用户名已被注册'
    return
  }
  userList.push({username:regUser.value,password:regPwd.value})
  localStorage.setItem('userList',JSON.stringify(userList))
  ElMessage.success('注册成功！请登录')
  router.push('/login')
}
const goLogin = ()=>{
  router.push('/login')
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

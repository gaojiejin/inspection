<template>
  <div class="login-screen" @mousemove="handleMouseMove">
    <div class="login-bg" :style="backgroundStyle"></div>
    <div class="login-overlay"></div>
    <div class="login-radar login-radar--outer"></div>
    <div class="login-radar login-radar--inner"></div>
    <div class="login-ground"></div>

    <div ref="shell" class="login-shell">
      <div class="system-title">
        <div class="system-title__line system-title__line--left"></div>
        <div class="system-title__main">
          <div class="system-logo">
            <span></span>
            <span></span>
          </div>
          <h1>{{ config.app.title }}</h1>
        </div>
        <div class="system-title__line system-title__line--right"></div>
      </div>

      <section class="login-panel">
        <div ref="visualPanel" class="login-visual">
          <div class="login-visual__frame"></div>
          <div class="login-visual__bg" :style="visualStyle"></div>
          <div class="login-visual__haze"></div>
          <img class="login-visual__drone" :src="droneImage" alt="" />

          <div class="visual-model">
            <div class="visual-model__pillar"></div>
            <div class="visual-model__cabinet"></div>
            <div class="visual-model__tank"></div>
            <div class="visual-model__stack"></div>
            <div class="visual-model__block visual-model__block--a"></div>
            <div class="visual-model__block visual-model__block--b"></div>
            <div class="visual-model__pipe visual-model__pipe--one"></div>
            <div class="visual-model__pipe visual-model__pipe--two"></div>
          </div>

          <div class="login-visual__floor"></div>
        </div>

        <div ref="formPanel" class="login-form-wrap">
          <div class="login-form-card">
            <div class="login-form-head">
              <h2>用户登录</h2>
            </div>

            <el-form class="login-form" :model="form" @submit.native.prevent="handleLogin">
              <el-form-item>
                <el-input
                  v-model.trim="form.username"
                  prefix-icon="el-icon-user-solid"
                  placeholder="请输入用户名"
                  @keyup.enter.native="handleLogin"
                />
              </el-form-item>

              <el-form-item>
                <el-input
                  v-model.trim="form.password"
                  prefix-icon="el-icon-lock"
                  show-password
                  placeholder="请输入密码"
                  @keyup.enter.native="handleLogin"
                />
              </el-form-item>

              <el-button
                class="login-submit"
                type="primary"
                :loading="loading"
                @click="handleLogin"
              >
                {{ loading ? '登录中...' : '登 录' }}
              </el-button>
            </el-form>

            <button type="button" class="download-link" @click="downloadCert">
              {{ config.auth.downloadCertText }}
            </button>
            <div class="demo-hint">{{ config.auth.demoHint }}</div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import loginBackground from '@/assets/login/background.avif';
import powerTowerImage from '@/assets/login/power-tower.jpg';
import droneImage from '@/assets/login/drone.jpg';
import {
  authenticateUser,
  getPortalConfig,
  getSession,
  saveSession
} from '@/utils/portal';

export default {
  name: 'LoginView',
  data() {
    return {
      config: getPortalConfig(),
      backgroundStyle: {
        backgroundImage: `linear-gradient(180deg, rgba(1, 15, 36, 0.34), rgba(1, 11, 28, 0.72)), url(${loginBackground})`
      },
      visualStyle: {
        backgroundImage: `linear-gradient(180deg, rgba(0, 39, 86, 0.18), rgba(1, 16, 38, 0.78)), url(${powerTowerImage})`
      },
      droneImage,
      form: {
        username: 'q',
        password: ''
      },
      loading: false
    };
  },
  created() {
    if (getSession()) {
      this.$router.replace('/portal');
    }
  },
  methods: {
    handleMouseMove(event) {
      const x = (event.clientX / window.innerWidth - 0.5) * 12;
      const y = (event.clientY / window.innerHeight - 0.5) * 12;

      if (this.$refs.visualPanel) {
        this.$refs.visualPanel.style.transform = `translate3d(${x * -0.32}px, ${y * -0.32}px, 0)`;
      }

      if (this.$refs.formPanel) {
        this.$refs.formPanel.style.transform = `translate3d(${x * 0.18}px, ${y * 0.18}px, 0)`;
      }

      if (this.$refs.shell) {
        this.$refs.shell.style.transform = `translate3d(${x * 0.06}px, ${y * 0.06}px, 0)`;
      }
    },
    handleLogin() {
      if (!this.form.username || !this.form.password) {
        this.$message.warning('请输入账号和密码');
        return;
      }

      this.loading = true;

      window.setTimeout(() => {
        const user = authenticateUser(this.form.username, this.form.password);
        if (!user) {
          this.loading = false;
          this.$message.error('账号或密码错误，请使用本地演示账号');
          return;
        }

        saveSession(user);
        this.$message.success('登录成功，正在进入系统');
        this.$router.replace('/portal');
      }, 700);
    },
    downloadCert() {
      this.$message.info('当前为纯前端演示版本，暂未提供证书下载');
    }
  }
};
</script>

<style>
.login-screen {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: #021225;
}

.login-bg,
.login-overlay,
.login-radar,
.login-ground {
  position: absolute;
  inset: 0;
}

.login-bg {
  background-position: center;
  background-size: cover;
  filter: brightness(0.4) saturate(1.08);
  transform: scale(1.06);
}

.login-overlay {
  background:
    radial-gradient(circle at 50% 14%, rgba(40, 136, 216, 0.28), transparent 34%),
    radial-gradient(circle at 50% 100%, rgba(24, 101, 165, 0.22), transparent 34%),
    linear-gradient(180deg, rgba(1, 12, 28, 0.12), rgba(1, 11, 26, 0.72));
}

.login-radar {
  left: 50%;
  top: 50%;
  margin: auto;
  border-radius: 50%;
  border: 1px solid rgba(72, 170, 234, 0.08);
  transform: translate(-50%, -56%);
}

.login-radar--outer {
  width: 1320px;
  height: 1320px;
}

.login-radar--inner {
  width: 980px;
  height: 980px;
  border-style: dashed;
  opacity: 0.42;
}

.login-ground {
  top: auto;
  left: 50%;
  bottom: -10vh;
  width: 130vw;
  height: 34vh;
  transform: translateX(-50%) perspective(760px) rotateX(82deg);
  background-image:
    linear-gradient(rgba(42, 144, 212, 0.2) 1px, transparent 1px),
    linear-gradient(90deg, rgba(42, 144, 212, 0.2) 1px, transparent 1px);
  background-size: 48px 48px;
  opacity: 0.28;
}

.login-shell {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 42px 24px 36px;
  transition: transform 0.18s ease-out;
}

.system-title {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  width: min(860px, calc(100% - 40px));
  margin-bottom: -16px;
}

.system-title__line {
  position: relative;
  flex: 1;
  height: 16px;
  max-width: 176px;
}

.system-title__line::before,
.system-title__line::after {
  content: '';
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}

.system-title__line::before {
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(90, 213, 255, 0.95), rgba(34, 125, 196, 0.6));
}

.system-title__line::after {
  width: 26px;
  height: 10px;
  background: linear-gradient(90deg, rgba(80, 205, 255, 0.88), rgba(20, 120, 190, 0.68));
}

.system-title__line--left::before {
  left: 0;
  right: 30px;
}

.system-title__line--left::after {
  right: 0;
  clip-path: polygon(0 0, 100% 0, 68% 100%, 0 100%);
}

.system-title__line--right::before {
  right: 0;
  left: 30px;
  background: linear-gradient(90deg, rgba(34, 125, 196, 0.6), rgba(90, 213, 255, 0.95), transparent);
}

.system-title__line--right::after {
  left: 0;
  clip-path: polygon(32% 0, 100% 0, 100% 100%, 0 100%);
}

.system-title__main {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid rgba(65, 172, 240, 0.46);
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(6, 79, 144, 0.94), rgba(4, 46, 101, 0.94));
  box-shadow: 0 14px 30px rgba(0, 18, 40, 0.28), inset 0 0 18px rgba(87, 214, 255, 0.12);
}

.system-logo {
  position: relative;
  flex: 0 0 26px;
  width: 26px;
  height: 26px;
  transform: rotate(45deg);
  border-radius: 5px;
  background: linear-gradient(180deg, #ff7a32, #d63c16);
  box-shadow: 0 8px 18px rgba(219, 71, 33, 0.3);
}

.system-logo span {
  position: absolute;
  background: rgba(255, 218, 118, 0.94);
}

.system-logo span:first-child {
  top: 5px;
  left: 4px;
  width: 9px;
  height: 2px;
  box-shadow: 0 5px 0 rgba(255, 218, 118, 0.94), 0 10px 0 rgba(255, 218, 118, 0.94);
}

.system-logo span:last-child {
  top: 4px;
  right: 5px;
  width: 2px;
  height: 9px;
  box-shadow: -5px 0 0 rgba(255, 218, 118, 0.94), -10px 0 0 rgba(255, 218, 118, 0.94);
}

.system-title__main h1 {
  margin: 0;
  color: #eefbff;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-shadow: 0 0 12px rgba(93, 213, 255, 0.24);
}

.login-panel {
  position: relative;
  display: grid;
  grid-template-columns: 1.18fr 0.82fr;
  width: min(1120px, 90vw);
  min-height: 470px;
  padding: 44px 34px 30px;
  border: 1px solid rgba(64, 178, 246, 0.42);
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(4, 38, 80, 0.84), rgba(3, 24, 58, 0.9));
  box-shadow: inset 0 0 34px rgba(49, 165, 243, 0.08), 0 18px 40px rgba(0, 14, 34, 0.4), 0 0 18px rgba(58, 169, 238, 0.18);
}

.login-panel::before {
  content: '';
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(101, 214, 255, 0.08);
  border-radius: 12px;
  pointer-events: none;
}

.login-panel::after {
  content: '';
  position: absolute;
  left: 28px;
  right: 28px;
  top: 28px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(103, 220, 255, 0.4), transparent);
  pointer-events: none;
}

.login-visual,
.login-form-wrap {
  position: relative;
  min-width: 0;
  transition: transform 0.18s ease-out;
}

.login-visual {
  min-height: 360px;
  margin-right: 18px;
  border-radius: 14px;
  overflow: hidden;
}

.login-visual__frame,
.login-visual__bg,
.login-visual__haze,
.login-visual__floor,
.visual-model,
.login-visual__drone {
  position: absolute;
}

.login-visual__frame {
  inset: 0;
  border: 1px solid rgba(79, 191, 247, 0.16);
  border-radius: 14px;
  box-shadow: inset 0 0 26px rgba(77, 185, 239, 0.08);
}

.login-visual__bg {
  inset: 0;
  background-position: center;
  background-size: cover;
  filter: hue-rotate(165deg) saturate(1.3) brightness(0.52);
  opacity: 0.34;
  transform: scale(1.12);
}

.login-visual__haze {
  inset: 0;
  background:
    radial-gradient(circle at 58% 55%, rgba(60, 173, 244, 0.22), transparent 30%),
    linear-gradient(180deg, rgba(4, 44, 96, 0.16), rgba(2, 18, 40, 0.12));
}

.login-visual__drone {
  top: 48px;
  left: 24px;
  width: 150px;
  filter: brightness(1.1) saturate(1.08) drop-shadow(0 12px 20px rgba(71, 190, 255, 0.22));
  mix-blend-mode: screen;
  opacity: 0.95;
  animation: drone-float 4.5s ease-in-out infinite;
}

.visual-model {
  left: 12%;
  right: 12%;
  bottom: 60px;
  height: 230px;
}

.visual-model__pillar,
.visual-model__cabinet,
.visual-model__tank,
.visual-model__stack,
.visual-model__block,
.visual-model__pipe {
  position: absolute;
  border: 1px solid rgba(89, 195, 248, 0.24);
  background: linear-gradient(180deg, rgba(58, 155, 226, 0.46), rgba(6, 52, 103, 0.74));
  box-shadow: 0 14px 30px rgba(0, 8, 22, 0.18);
}

.visual-model__pillar {
  left: 18%;
  bottom: 42px;
  width: 86px;
  height: 170px;
  clip-path: polygon(50% 0, 72% 0, 100% 100%, 0 100%, 28% 0);
  background: linear-gradient(180deg, rgba(81, 192, 248, 0.1), rgba(20, 92, 149, 0.06));
}

.visual-model__cabinet {
  left: 34%;
  bottom: 70px;
  width: 80px;
  height: 100px;
  border-radius: 10px;
}

.visual-model__tank {
  left: 51%;
  bottom: 48px;
  width: 92px;
  height: 180px;
  border-radius: 52px 52px 16px 16px;
}

.visual-model__stack {
  right: 16%;
  bottom: 54px;
  width: 50px;
  height: 198px;
  border-radius: 26px 26px 10px 10px;
  background: repeating-linear-gradient(180deg, rgba(64, 178, 246, 0.72) 0 18px, rgba(9, 67, 126, 0.84) 18px 36px);
}

.visual-model__block {
  bottom: 36px;
  border-radius: 10px;
}

.visual-model__block--a {
  left: 30%;
  width: 150px;
  height: 74px;
}

.visual-model__block--b {
  right: 28%;
  width: 72px;
  height: 58px;
}

.visual-model__pipe {
  height: 2px;
  border: none;
  background: linear-gradient(90deg, rgba(95, 212, 255, 0.04), rgba(95, 212, 255, 0.68), rgba(95, 212, 255, 0.04));
}

.visual-model__pipe--one {
  left: 20%;
  right: 18%;
  top: 86px;
}

.visual-model__pipe--two {
  left: 26%;
  right: 12%;
  top: 136px;
}

.login-visual__floor {
  left: 8%;
  right: 10%;
  bottom: 10px;
  height: 170px;
  border: 1px solid rgba(89, 192, 246, 0.14);
  border-radius: 18px;
  background-image:
    linear-gradient(rgba(56, 146, 209, 0.16) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 146, 209, 0.16) 1px, transparent 1px);
  background-size: 24px 24px;
  transform: perspective(360px) rotateX(70deg);
  transform-origin: bottom;
  opacity: 0.7;
}

.login-form-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 20px;
}

.login-form-wrap::before {
  content: '';
  position: absolute;
  left: 0;
  top: 12%;
  bottom: 12%;
  width: 1px;
  background: linear-gradient(180deg, transparent, rgba(90, 212, 255, 0.3), transparent);
}

.login-form-card {
  width: 100%;
  max-width: 380px;
}

.login-form-head h2 {
  margin: 0 0 22px;
  color: #eef9ff;
  font-size: 20px;
  font-weight: 500;
  text-align: center;
  letter-spacing: 1px;
}

.login-form .el-form-item {
  margin-bottom: 18px;
}

.login-form .el-input__inner {
  height: 50px;
  border: 1px solid rgba(45, 127, 192, 0.34);
  border-radius: 4px;
  background: rgba(3, 35, 75, 0.58);
  color: #f0fbff;
  font-size: 15px;
}

.login-form .el-input__inner::placeholder {
  color: rgba(197, 226, 244, 0.76);
}

.login-form .el-input__prefix,
.login-form .el-input__suffix,
.login-form .el-input__icon {
  color: rgba(233, 245, 255, 0.9);
  font-size: 17px;
}

.login-submit {
  width: 100%;
  height: 50px;
  margin-top: 4px;
  border: none;
  border-radius: 4px;
  background: linear-gradient(180deg, #1f8ef2, #165dc1) !important;
  box-shadow: 0 10px 20px rgba(15, 98, 191, 0.26);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 8px;
}

.download-link {
  display: block;
  margin: 22px auto 0;
  border: none;
  background: transparent;
  color: #3ca5ff;
  font-size: 14px;
  cursor: pointer;
}

.demo-hint {
  margin-top: 14px;
  color: rgba(173, 215, 245, 0.62);
  font-size: 12px;
  text-align: center;
}

@keyframes drone-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-9px);
  }
}

@media (max-width: 1100px) {
  .login-shell {
    padding: 28px 18px 22px;
  }

  .system-title {
    width: min(760px, calc(100% - 12px));
  }

  .system-title__main h1 {
    font-size: 16px;
  }

  .login-panel {
    grid-template-columns: 1fr;
    min-height: auto;
    padding: 40px 22px 24px;
  }

  .login-visual {
    margin-right: 0;
    margin-bottom: 18px;
    min-height: 300px;
  }

  .login-form-wrap {
    padding-left: 0;
  }

  .login-form-wrap::before {
    display: none;
  }
}

@media (max-width: 768px) {
  .login-ground,
  .login-radar,
  .system-title__line {
    display: none;
  }

  .login-shell {
    padding: 16px 12px;
  }

  .system-title {
    width: 100%;
    margin-bottom: -10px;
  }

  .system-title__main {
    width: 100%;
    justify-content: center;
    border-radius: 16px;
  }

  .system-title__main h1 {
    font-size: 15px;
    text-align: center;
  }

  .login-panel {
    width: 100%;
    padding: 34px 14px 18px;
    border-radius: 14px;
  }

  .login-panel::before {
    inset: 8px;
  }

  .login-panel::after {
    left: 18px;
    right: 18px;
    top: 20px;
  }

  .login-visual {
    min-height: 220px;
  }

  .login-visual__drone {
    top: 24px;
    left: 10px;
    width: 96px;
  }

  .visual-model {
    left: 10%;
    right: 10%;
    bottom: 40px;
    height: 150px;
  }

  .visual-model__pillar {
    width: 58px;
    height: 116px;
  }

  .visual-model__cabinet {
    left: 31%;
    width: 54px;
    height: 64px;
  }

  .visual-model__tank {
    left: 49%;
    width: 64px;
    height: 124px;
  }

  .visual-model__stack {
    width: 34px;
    height: 136px;
  }

  .visual-model__block--a {
    left: 28%;
    width: 110px;
    height: 48px;
  }

  .visual-model__block--b {
    width: 54px;
    height: 40px;
  }

  .login-visual__floor {
    height: 110px;
  }

  .login-form-card {
    max-width: none;
  }

  .login-form-head h2 {
    margin-bottom: 18px;
    font-size: 18px;
  }

  .login-form .el-input__inner,
  .login-submit {
    height: 46px;
  }
}
</style>

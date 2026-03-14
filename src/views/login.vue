<template>
  <div class="login-screen" @mousemove="handleMouseMove" @mouseleave="resetMouseMove">
  <div class="login-bg" :style="backgroundStyle"></div>
  <div class="login-overlay"></div>
  <div class="login-atmosphere login-atmosphere--left"></div>
  <div class="login-atmosphere login-atmosphere--right"></div>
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
      <div class="system-title__text">
      <h1>{{ config.app.title }}</h1>
      </div>
      </div>
      <div class="system-title__line system-title__line--right"></div>
   </div>

      <section class="login-panel">
        <div ref="visualPanel" class="login-visual">
          <div class="login-visual__frame"></div>
          <login-particle-field class="login-visual__scene" />
          <div class="login-visual__haze"></div>
          <div class="login-visual__floor"></div>
        </div>

        <div ref="formPanel" class="login-form-wrap">
  <div class="login-form-card">
    <span class="login-form-card__corner login-form-card__corner--lt"></span>
    <span class="login-form-card__corner login-form-card__corner--rt"></span>
    <span class="login-form-card__corner login-form-card__corner--lb"></span>
    <span class="login-form-card__corner login-form-card__corner--rb"></span>

    <div class="login-form-head">
      <div class="login-form-head__badge">CONTROL ACCESS</div>
      <h2>用户登录</h2>
      <p>新能源场站智能运维安全接入入口</p>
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

    <div class="login-form-meta">
      <span>统一认证</span>
      <span>安全校验</span>
      <span>权限接入</span>
    </div>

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
import LoginParticleField from '@/components/login/LoginParticleField.vue';
import {
  authenticateUser,
  getPortalConfig,
  getSession,
  saveSession
} from '@/utils/portal';

export default {
  name: 'LoginView',
  components: {
    LoginParticleField
  },
  data() {
    return {
      config: getPortalConfig(),
      backgroundStyle: {
        backgroundImage: `linear-gradient(180deg, rgba(1, 15, 36, 0.34), rgba(1, 11, 28, 0.72)), url(${loginBackground})`
      },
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
    resetMouseMove() {
  if (this.$refs.visualPanel) {
    this.$refs.visualPanel.style.transform = 'translate3d(0, 0, 0)';
  }

  if (this.$refs.formPanel) {
    this.$refs.formPanel.style.transform = 'translate3d(0, 0, 0)';
  }

  if (this.$refs.shell) {
    this.$refs.shell.style.transform = 'translate3d(0, 0, 0)';
  }
},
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
  filter: brightness(0.24) saturate(1.02);
  transform: scale(1.06);
}

.login-overlay {
  background:
    radial-gradient(circle at 50% 14%, rgba(40, 136, 216, 0.26), transparent 30%),
    radial-gradient(circle at 50% 54%, rgba(18, 106, 184, 0.12), transparent 24%),
    linear-gradient(180deg, rgba(1, 12, 28, 0.06), rgba(1, 11, 26, 0.78));
}

.login-atmosphere {
  position: absolute;
  inset: auto;
  pointer-events: none;
  filter: blur(56px);
  opacity: 0.65;
}

.login-atmosphere--left {
  left: -6%;
  top: 18%;
  width: 28vw;
  height: 22vw;
  background: radial-gradient(circle, rgba(56, 178, 255, 0.14), rgba(56, 178, 255, 0));
}

.login-atmosphere--right {
  right: -8%;
  top: 12%;
  width: 32vw;
  height: 24vw;
  background: radial-gradient(circle, rgba(26, 106, 255, 0.12), rgba(26, 106, 255, 0));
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
  z-index: 4;
  width: min(980px, calc(100% - 40px));
  margin-bottom: -18px;
}

.system-title__main {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 54px;
  padding: 0 20px 0 18px;
  border: 1px solid rgba(65, 172, 240, 0.42);
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(7, 84, 150, 0.96), rgba(4, 47, 103, 0.94));
  box-shadow:
    0 16px 34px rgba(0, 18, 40, 0.34),
    inset 0 0 18px rgba(87, 214, 255, 0.12),
    0 0 20px rgba(78, 196, 255, 0.12);
}

.system-title__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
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

.system-title__text p {
  margin: 0;
  color: rgba(188, 237, 255, 0.72);
  font-size: 11px;
  letter-spacing: 1.2px;
}

.login-panel {
  position: relative;
  display: grid;
  grid-template-columns: 1.35fr 0.72fr;
  width: min(1240px, 92vw);
  min-height: 540px;
  padding: 46px 38px 34px;
  border: 1px solid rgba(64, 178, 246, 0.34);
  border-radius: 22px;
  background: linear-gradient(180deg, rgba(4, 38, 80, 0.70), rgba(3, 24, 58, 0.90));
  box-shadow:
    inset 0 0 42px rgba(49, 165, 243, 0.08),
    0 24px 54px rgba(0, 14, 34, 0.42),
    0 0 24px rgba(58, 169, 238, 0.12);
  backdrop-filter: blur(8px);
}

.login-panel::before {
  content: '';
  position: absolute;
  inset: 12px;
  border: 1px solid rgba(101, 214, 255, 0.08);
  border-radius: 16px;
  pointer-events: none;
}

.login-panel::after {
  content: '';
  position: absolute;
  left: 34px;
  right: 34px;
  top: 30px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(103, 220, 255, 0.42), transparent);
  pointer-events: none;
}

.login-visual,
.login-form-wrap {
  position: relative;
  min-width: 0;
  transition: transform 0.18s ease-out;
}

/* .login-visual {
  min-height: 360px;
  margin-right: 18px;
  border-radius: 14px;
  overflow: hidden;
} */


.login-visual__frame,
.login-visual__scene,
.login-visual__haze,
.login-visual__floor {
  position: absolute;
}

/* .login-visual__frame {
  inset: 0;
  border: 1px solid rgba(79, 191, 247, 0.16);
  border-radius: 14px;
  box-shadow: inset 0 0 26px rgba(77, 185, 239, 0.08);
} */
/* 修改-新增 */
.login-visual {
  min-height: 410px;
  margin-right: 24px;
  border-radius: 16px;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(2, 26, 56, 0.94), rgba(2, 16, 38, 0.98));
  box-shadow:
    inset 0 0 44px rgba(46, 165, 240, 0.08),
    0 0 0 1px rgba(76, 198, 255, 0.04);
}

.login-visual__scene {
  inset: 0;
  z-index: 1;
}

.login-visual__frame {
  inset: 0;
  z-index: 4;
  border: 1px solid rgba(79, 191, 247, 0.12);
  border-radius: 16px;
  box-shadow: inset 0 0 26px rgba(77, 185, 239, 0.08);
}

.login-visual__haze {
  inset: 0;
  z-index: 2;
  background:
    radial-gradient(circle at 52% 58%, rgba(60, 173, 244, 0.10), transparent 28%),
    linear-gradient(180deg, rgba(4, 44, 96, 0.03), rgba(2, 18, 40, 0.08));
  pointer-events: none;
}

.login-visual__floor {
  left: 8%;
  right: 10%;
  bottom: 10px;
  height: 170px;
  z-index: 3;
  border: 1px solid rgba(89, 192, 246, 0.10);
  border-radius: 18px;
  background-image:
    linear-gradient(rgba(56, 146, 209, 0.15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 146, 209, 0.15) 1px, transparent 1px);
  background-size: 24px 24px;
  transform: perspective(360px) rotateX(70deg);
  transform-origin: bottom;
  opacity: 0.42;
  pointer-events: none;
}
/* 修改-新增到此 */


/* .login-visual__floor {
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
} */

.login-form-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 26px;
}

.login-form-wrap::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10%;
  bottom: 10%;
  width: 1px;
  background: linear-gradient(180deg, transparent, rgba(90, 212, 255, 0.24), transparent);
}

.login-form-card {
  position: relative;
  width: 100%;
  max-width: 392px;
  padding: 28px 26px 22px;
  border: 1px solid rgba(78, 196, 255, 0.12);
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(4, 33, 74, 0.54), rgba(3, 22, 50, 0.86));
  box-shadow:
    inset 0 0 24px rgba(72, 198, 255, 0.04),
    0 10px 24px rgba(0, 11, 28, 0.18);
  backdrop-filter: blur(8px);
}
.login-form-card::before {
  content: '';
  position: absolute;
  left: 22px;
  right: 22px;
  top: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(108, 236, 255, 0.85), rgba(128, 255, 212, 0.78), transparent);
}
.login-form-card__corner {
  position: absolute;
  width: 18px;
  height: 18px;
  border-color: rgba(98, 222, 255, 0.42);
  pointer-events: none;
}

.login-form-card__corner--lt {
  left: 10px;
  top: 10px;
  border-left: 1px solid;
  border-top: 1px solid;
}

.login-form-card__corner--rt {
  right: 10px;
  top: 10px;
  border-right: 1px solid;
  border-top: 1px solid;
}

.login-form-card__corner--lb {
  left: 10px;
  bottom: 10px;
  border-left: 1px solid;
  border-bottom: 1px solid;
}

.login-form-card__corner--rb {
  right: 10px;
  bottom: 10px;
  border-right: 1px solid;
  border-bottom: 1px solid;
}

.login-form-head {
  margin-bottom: 18px;
}

.login-form-head__badge {
  width: fit-content;
  margin: 0 auto 10px;
  padding: 4px 10px;
  border: 1px solid rgba(99, 220, 255, 0.18);
  border-radius: 999px;
  background: rgba(4, 39, 84, 0.42);
  color: rgba(176, 234, 255, 0.74);
  font-size: 10px;
  letter-spacing: 1.4px;
}

.login-form-head h2 {
  margin: 0 0 8px;
  color: #eef9ff;
  font-size: 22px;
  font-weight: 600;
  text-align: center;
  letter-spacing: 1px;
}

.login-form-head p {
  margin: 0;
  color: rgba(173, 231, 255, 0.74);
  font-size: 12px;
  text-align: center;
  letter-spacing: 1px;
}

.login-form .el-form-item {
  margin-bottom: 18px;
}

.login-form .el-input__inner {
  height: 50px;
  border: 1px solid rgba(58, 154, 220, 0.28);
  border-radius: 11px;
  background: rgba(3, 35, 75, 0.72);
  box-shadow:
    inset 0 0 14px rgba(68, 196, 255, 0.04),
    0 0 0 1px rgba(62, 157, 230, 0.02);
  color: #f0fbff;
  font-size: 15px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.login-form .el-input__inner:focus {
  border-color: rgba(108, 236, 255, 0.58);
  background: rgba(4, 42, 88, 0.78);
  box-shadow:
    0 0 0 3px rgba(72, 198, 255, 0.08),
    inset 0 0 14px rgba(68, 196, 255, 0.06);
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
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 50px;
  margin-top: 6px;
  border: none;
  border-radius: 11px;
  background: linear-gradient(90deg, #2f7cff, #31b2e9 55%, #57d6b0) !important;
  box-shadow:
    0 12px 24px rgba(15, 98, 191, 0.26),
    inset 0 0 18px rgba(255, 255, 255, 0.08);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 8px;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.login-submit::before {
  content: '';
  position: absolute;
  top: 0;
  left: -35%;
  width: 35%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.28), transparent);
  transform: skewX(-22deg);
  animation: submit-sheen 3.6s linear infinite;
}

.login-submit:hover,
.login-submit:focus {
  transform: translateY(-1px);
  box-shadow:
    0 16px 28px rgba(20, 120, 220, 0.32),
    inset 0 0 18px rgba(255, 255, 255, 0.10);
}

.login-form-meta {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin: 14px 0 4px;
}

.login-form-meta span {
  padding: 4px 8px;
  border: 1px solid rgba(92, 210, 255, 0.14);
  border-radius: 999px;
  background: rgba(5, 34, 76, 0.34);
  color: rgba(180, 232, 255, 0.66);
  font-size: 11px;
}

.download-link {
  display: block;
  margin: 18px auto 0;
  border: none;
  background: transparent;
  color: #47d6d7;
  font-size: 14px;
  cursor: pointer;
}

.demo-hint {
  margin-top: 14px;
  color: rgba(173, 215, 245, 0.62);
  font-size: 12px;
  text-align: center;
}

@keyframes submit-sheen {
  0% {
    left: -35%;
  }
  100% {
    left: 135%;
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
    margin-bottom: 20px;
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
    padding: 12px 14px;
  }

  .system-title__text {
    align-items: center;
  }

  .system-title__main h1 {
    font-size: 15px;
    text-align: center;
  }

  .system-title__text p {
    font-size: 10px;
    text-align: center;
    letter-spacing: 0.8px;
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

  
  .login-visual__floor {
  left: 6%;
  right: 8%;
  height: 96px;
}

  .login-form-card {
    padding: 20px 16px 16px;
    max-width: none;
  }

  .login-form-head h2 {
    font-size: 18px;
  }
  .login-form-head p {
    font-size: 11px;
    letter-spacing: 0.8px;
  }

   .login-form-meta {
    flex-wrap: wrap;
  }

  .login-form .el-input__inner,
  .login-submit {
    height: 46px;
  }
}
</style>

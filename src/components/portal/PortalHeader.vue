<template>
  <header class="portal-header">
    <div class="portal-brand">
      <div class="brand-logo">
        <span></span>
        <span></span>
      </div>
      <div class="brand-copy">
        <h1>{{ title }}</h1>
        <p>{{ subTitle }}</p>
      </div>
    </div>

    <div class="portal-top-nav">
      <button
        v-for="menu in menus"
        :key="menu.name"
        type="button"
        class="top-nav-item"
        :class="{ 'is-active': activeTopName === menu.name }"
        @click="$emit('select-top-menu', menu)"
      >
        {{ menu.meta.title }}
      </button>
    </div>

    <div class="portal-header-actions">
      <button type="button" class="header-icon mobile-only" @click="$emit('toggle-sidebar')">
        <i class="el-icon-menu"></i>
      </button>
      <div class="user-chip">
        <i class="el-icon-user-solid"></i>
        <div>
          <strong>{{ user.name }}</strong>
          <span>{{ user.role }}</span>
        </div>
      </div>
      <button type="button" class="header-icon" @click="$emit('toggle-fullscreen')">
        <i class="el-icon-full-screen"></i>
      </button>
      <button type="button" class="header-icon" @click="$emit('logout')">
        <i class="el-icon-switch-button"></i>
      </button>
    </div>
  </header>
</template>

<script>
export default {
  name: 'PortalHeader',
  props: {
    title: {
      type: String,
      default: ''
    },
    subTitle: {
      type: String,
      default: ''
    },
    menus: {
      type: Array,
      default: () => []
    },
    activeTopName: {
      type: String,
      default: ''
    },
    user: {
      type: Object,
      default: () => ({})
    }
  }
};
</script>

<style scoped>
.portal-header {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 420px 1fr 300px;
  align-items: center;
  gap: 20px;
  min-height: 84px;
  padding: 0 18px 0 20px;
  border-bottom: 1px solid rgba(54, 139, 201, 0.28);
  background: linear-gradient(180deg, rgba(1, 34, 72, 0.96), rgba(2, 29, 61, 0.94));
  box-shadow: 0 10px 28px rgba(1, 10, 28, 0.32);
}

.portal-brand {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.brand-logo {
  position: relative;
  flex: 0 0 46px;
  width: 46px;
  height: 46px;
  transform: rotate(45deg);
  border-radius: 8px;
  background: linear-gradient(180deg, #ff7f38, #d13515);
  box-shadow: 0 8px 18px rgba(219, 71, 33, 0.35);
}

.brand-logo span {
  position: absolute;
  background: rgba(255, 216, 114, 0.92);
}

.brand-logo span:first-child {
  top: 10px;
  left: 7px;
  width: 14px;
  height: 3px;
  box-shadow: 0 9px 0 rgba(255, 216, 114, 0.92), 0 18px 0 rgba(255, 216, 114, 0.92);
}

.brand-logo span:last-child {
  top: 7px;
  right: 10px;
  width: 3px;
  height: 14px;
  box-shadow: -9px 0 0 rgba(255, 216, 114, 0.92), -18px 0 0 rgba(255, 216, 114, 0.92);
}

.brand-copy {
  min-width: 0;
}

.brand-copy h1 {
  margin: 0;
  color: #f2fbff;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 1px;
  white-space: nowrap;
}

.brand-copy p {
  margin: 6px 0 0;
  color: rgba(167, 215, 247, 0.7);
  font-size: 11px;
  letter-spacing: 1.8px;
}

.portal-top-nav {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  overflow-x: auto;
  padding: 8px 0;
}

.portal-top-nav::-webkit-scrollbar {
  height: 0;
}

.top-nav-item {
  flex: 0 0 auto;
  min-width: 120px;
  height: 46px;
  padding: 0 24px;
  border: 1px solid rgba(61, 151, 217, 0.22);
  background: linear-gradient(180deg, rgba(8, 61, 112, 0.74), rgba(5, 45, 84, 0.74));
  clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
  color: #bfe6ff;
  font-size: 16px;
  cursor: pointer;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.top-nav-item:hover,
.top-nav-item.is-active {
  border-color: rgba(94, 208, 255, 0.52);
  color: #f4fbff;
  transform: translateY(-1px);
  box-shadow: inset 0 0 18px rgba(84, 197, 255, 0.18), 0 8px 16px rgba(0, 40, 88, 0.22);
}

.top-nav-item.is-active {
  background: linear-gradient(180deg, rgba(13, 108, 185, 0.9), rgba(6, 60, 117, 0.88));
}

.portal-header-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

.user-chip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  height: 42px;
  border: 1px solid rgba(57, 142, 204, 0.3);
  border-radius: 999px;
  background: rgba(4, 43, 86, 0.76);
  color: #eaf8ff;
}

.user-chip i {
  color: #7fd0ff;
  font-size: 18px;
}

.user-chip strong,
.user-chip span {
  display: block;
}

.user-chip strong {
  font-size: 13px;
  font-weight: 600;
}

.user-chip span {
  margin-top: 2px;
  color: rgba(177, 216, 246, 0.68);
  font-size: 11px;
}

.header-icon {
  width: 42px;
  height: 42px;
  border: 1px solid rgba(57, 142, 204, 0.3);
  border-radius: 50%;
  background: rgba(4, 43, 86, 0.76);
  color: #dff5ff;
  font-size: 18px;
  cursor: pointer;
}

.mobile-only {
  display: none;
}

@media (max-width: 1200px) {
  .portal-header {
    grid-template-columns: 1fr;
    padding: 14px 16px;
  }

  .portal-brand,
  .portal-header-actions {
    justify-content: space-between;
  }

  .mobile-only {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .brand-copy h1 {
    font-size: 18px;
    white-space: normal;
  }

  .user-chip {
    display: none;
  }
}
</style>

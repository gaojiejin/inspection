<template>
  <div class="portal-shell">
    <div class="portal-shell__glow portal-shell__glow--left"></div>
    <div class="portal-shell__glow portal-shell__glow--right"></div>

    <portal-header
      :title="config.app.title"
      :sub-title="config.app.subTitle"
      :menus="portalMenus"
      :active-top-name="activeTopName"
      :user="user"
      @select-top-menu="handleTopMenuSelect"
      @toggle-sidebar="toggleSidebar"
      @toggle-fullscreen="toggleFullScreen"
      @logout="handleLogout"
    />

    <div class="portal-main">
      <div v-if="mobileSidebarOpen" class="sidebar-mask" @click="mobileSidebarOpen = false"></div>

      <portal-sidebar
        :sections="activeSections"
        :expanded-section-names="expandedSectionNames"
        :active-page-name="activePageName"
        :mobile-open="mobileSidebarOpen"
        @toggle-section="toggleSection"
        @select-page="handlePageSelect"
      />

      <main class="portal-content">
<!--        <portal-topbar-->
<!--          :breadcrumb="breadcrumb"-->
<!--          :notice="config.app.notice"-->
<!--          :user="user"-->
<!--          :current-time="currentTime"-->
<!--        />-->
        <router-view />
      </main>
    </div>
  </div>
</template>

<script>
import PortalHeader from '@/components/portal/PortalHeader.vue';
import PortalSidebar from '@/components/portal/PortalSidebar.vue';
import PortalTopbar from '@/components/portal/PortalTopbar.vue';
import { clearSession, getPortalConfig, getSession, saveNavPreference } from '@/utils/portal';

export default {
  name: 'PortalLayoutView',
  components: {
    PortalHeader,
    PortalSidebar,
    PortalTopbar
  },
  data() {
    return {
      config: getPortalConfig(),
      user: getSession() || {},
      expandedSectionNames: [],
      mobileSidebarOpen: false,
      currentTime: '',
      timer: null
    };
  },
  computed: {
    portalRootRoute() {
      return (this.$router.options.routes || []).find((route) => route.path === '/portal') || { children: [] };
    },
    portalMenus() {
      return (this.portalRootRoute.children || []).filter((route) => !route.hidden);
    },
    matchedMenuRoutes() {
      return (this.$route.matched || []).filter((route) => route.path !== '/portal');
    },
    activeTopRoute() {
      const matchedName = this.matchedMenuRoutes[0] && this.matchedMenuRoutes[0].name;
      return this.portalMenus.find((route) => route.name === matchedName) || this.portalMenus[0] || { children: [], meta: {} };
    },
    activeTopName() {
      return this.activeTopRoute.name || '';
    },
    activeSections() {
      return (this.activeTopRoute.children || []).filter((route) => !route.hidden);
    },
    activeSectionRoute() {
      const matchedName = this.matchedMenuRoutes[1] && this.matchedMenuRoutes[1].name;
      return this.activeSections.find((route) => route.name === matchedName) || this.activeSections[0] || { children: [], meta: {} };
    },
    activePageRoute() {
      const matchedName = this.matchedMenuRoutes[2] && this.matchedMenuRoutes[2].name;
      return ((this.activeSectionRoute.children || []).find((route) => route.name === matchedName)) || { meta: {} };
    },
    activePageName() {
      return this.activePageRoute.name || '';
    },
    breadcrumb() {
      return {
        topName: (this.activeTopRoute.meta && this.activeTopRoute.meta.title) || '--',
        sectionName: (this.activeSectionRoute.meta && this.activeSectionRoute.meta.title) || '--',
        pageName: (this.activePageRoute.meta && this.activePageRoute.meta.title) || (this.$route.meta && this.$route.meta.title) || '--'
      };
    }
  },
  watch: {
    $route: {
      immediate: true,
      handler() {
        this.syncRouteState();
      }
    }
  },
  created() {
    if (!this.user || !this.user.username) {
      this.$router.replace('/login');
      return;
    }

    this.updateClock();
    this.timer = window.setInterval(this.updateClock, 1000);
  },
  beforeDestroy() {
    if (this.timer) {
      window.clearInterval(this.timer);
    }
  },
  methods: {
    syncRouteState() {
      if (this.activeSectionRoute && this.activeSectionRoute.name && !this.expandedSectionNames.includes(this.activeSectionRoute.name)) {
        this.expandedSectionNames = this.expandedSectionNames.concat(this.activeSectionRoute.name);
      }

      saveNavPreference({
        path: this.$route.path,
        topRouteName: this.activeTopName,
        sectionRouteName: this.activeSectionRoute.name || '',
        pageRouteName: this.activePageName
      });
      this.mobileSidebarOpen = false;
    },
    resolveRouteTarget(route) {
      if (!route) {
        return null;
      }

      if (typeof route.redirect === 'string' && route.redirect !== 'noRedirect') {
        return route.redirect;
      }

      const children = (route.children || []).filter((item) => !item.hidden);
      if (children.length) {
        return this.resolveRouteTarget(children[0]);
      }

      if (route.name) {
        return { name: route.name };
      }

      return null;
    },
    handleTopMenuSelect(menu) {
      const target = this.resolveRouteTarget(menu);
      if (target) {
        this.$router.push(target);
      }
    },
    handlePageSelect(payload) {
      if (!payload || !payload.page) {
        return;
      }

      const target = this.resolveRouteTarget(payload.page);
      if (target) {
        this.$router.push(target);
      }
    },
    toggleSection(sectionName) {
      if (this.expandedSectionNames.includes(sectionName)) {
        this.expandedSectionNames = this.expandedSectionNames.filter((item) => item !== sectionName);
        return;
      }

      this.expandedSectionNames = this.expandedSectionNames.concat(sectionName);
    },
    toggleSidebar() {
      this.mobileSidebarOpen = !this.mobileSidebarOpen;
    },
    async toggleFullScreen() {
      try {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
          return;
        }

        await document.exitFullscreen();
      } catch (error) {
        this.$message.warning('当前环境暂不支持全屏切换');
      }
    },
    handleLogout() {
      clearSession();
      this.$router.replace('/login');
    },
    updateClock() {
      this.currentTime = new Intl.DateTimeFormat('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(new Date());
    }
  }
};
</script>

<style scoped>
.portal-shell {
  position: relative;
  min-height: 100vh;
  padding: 0;
  overflow: hidden;
  background:
    radial-gradient(circle at 20% 20%, rgba(11, 112, 210, 0.16), transparent 28%),
    radial-gradient(circle at 80% 12%, rgba(0, 184, 255, 0.12), transparent 22%),
    linear-gradient(180deg, #02152f 0%, #031125 42%, #04172f 100%);
}

.portal-shell::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(56, 120, 178, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 120, 178, 0.08) 1px, transparent 1px);
  background-size: 46px 46px;
  opacity: 0.32;
  pointer-events: none;
}

.portal-shell__glow {
  position: absolute;
  width: 420px;
  height: 420px;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.16;
  pointer-events: none;
}

.portal-shell__glow--left {
  top: 120px;
  left: -120px;
  background: #0d8fff;
}

.portal-shell__glow--right {
  right: -120px;
  bottom: 80px;
  background: #00bbff;
}

.portal-main {
  position: relative;
  z-index: 1;
  display: flex;
  min-height: calc(100vh - 84px);
}

.portal-content {
  flex: 1;
  min-width: 0;
  padding: 18px 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.sidebar-mask {
  display: none;
}

@media (max-width: 1200px) {
  .portal-main {
    min-height: auto;
  }

  .portal-content {
    padding: 16px;
  }

  .sidebar-mask {
    display: block;
    position: fixed;
    inset: 84px 0 0;
    z-index: 18;
    background: rgba(1, 12, 28, 0.56);
  }
}
</style>

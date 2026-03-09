<template>
  <aside class="portal-sidebar" :class="{ 'is-open': mobileOpen }">
    <div class="sidebar-panel">
      <div class="sidebar-sections">
        <div v-for="section in sections" :key="section.name" class="sidebar-section">
          <button type="button" class="section-header" @click="$emit('toggle-section', section.name)">
            <span class="section-mark"></span>
            <span class="section-name">{{ section.meta.title }}</span>
            <i class="section-arrow" :class="isSectionExpanded(section.name) ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"></i>
          </button>

          <div v-show="isSectionExpanded(section.name)" class="section-children">
            <button
              v-for="child in section.children || []"
              :key="child.name"
              type="button"
              class="child-link"
              :class="{ 'is-active': activePageName === child.name }"
              @click="$emit('select-page', { section, page: child })"
            >
              {{ child.meta.title }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script>
export default {
  name: 'PortalSidebar',
  props: {
    sections: {
      type: Array,
      default: () => []
    },
    expandedSectionNames: {
      type: Array,
      default: () => []
    },
    activePageName: {
      type: String,
      default: ''
    },
    mobileOpen: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    isSectionExpanded(sectionName) {
      return this.expandedSectionNames.includes(sectionName);
    }
  }
};
</script>

<style scoped>
.portal-sidebar {
  position: relative;
  flex: 0 0 260px;
  padding: 18px 16px 18px 0;
}

.sidebar-panel {
  height: 100%;
  margin-left: 16px;
  padding: 18px 0 16px;
  border: 1px solid rgba(44, 131, 198, 0.28);
  border-radius: 0 5px 5px 0;
  background: linear-gradient(180deg, rgba(3, 39, 82, 0.9), rgba(2, 24, 57, 0.9));
  box-shadow: inset 0 0 32px rgba(20, 116, 196, 0.08);
}

.sidebar-sections {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 16px 22px 14px;
  border: none;
  background: transparent;
  color: #f0fbff;
  font-size: 17px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}

.section-mark {
  width: 12px;
  height: 12px;
  transform: rotate(45deg);
  border: 1px solid rgba(102, 220, 255, 0.78);
  background: linear-gradient(180deg, rgba(72, 198, 255, 0.88), rgba(18, 115, 184, 0.88));
  box-shadow: 0 0 12px rgba(53, 174, 242, 0.24);
}

.section-name {
  flex: 1;
}

.section-arrow {
  color: rgba(151, 208, 246, 0.72);
  font-size: 14px;
}

.section-children {
  padding: 0 14px 8px 22px;
}

.child-link {
  position: relative;
  display: block;
  width: 100%;
  margin-bottom: 8px;
  padding: 15px 16px 15px 52px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: rgba(6, 46, 92, 0.48);
  color: rgba(220, 244, 255, 0.88);
  font-size: 16px;
  text-align: left;
  cursor: pointer;
}

.child-link::before {
  content: '';
  position: absolute;
  left: 24px;
  top: 50%;
  width: 12px;
  height: 2px;
  background: rgba(104, 210, 255, 0.6);
  transform: translateY(-50%);
}

.child-link:hover,
.child-link.is-active {
  border-color: rgba(63, 180, 255, 0.34);
  background: linear-gradient(180deg, rgba(10, 99, 176, 0.86), rgba(8, 70, 136, 0.88));
  box-shadow: inset 0 0 18px rgba(93, 215, 255, 0.12);
}

.child-link.is-active::after {
  content: '';
  position: absolute;
  top: 10px;
  right: 10px;
  width: 4px;
  height: calc(100% - 20px);
  border-radius: 999px;
  background: #53d7ff;
}

@media (max-width: 1200px) {
  .portal-sidebar {
    position: fixed;
    top: 84px;
    left: 0;
    bottom: 0;
    z-index: 20;
    width: 280px;
    padding-right: 0;
    transform: translateX(-100%);
    transition: transform 0.24s ease;
  }

  .portal-sidebar.is-open {
    transform: translateX(0);
  }
}
</style>

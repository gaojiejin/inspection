<template>
  <section class="content-topbar">
    <div>
      <div class="breadcrumb-line">
        <span>{{ breadcrumb.topName }}</span>
        <i class="el-icon-arrow-right"></i>
        <span>{{ breadcrumb.sectionName }}</span>
        <i class="el-icon-arrow-right"></i>
        <span class="is-current">{{ breadcrumb.pageName }}</span>
      </div>
      <p>{{ notice }}</p>
    </div>
    <div class="content-topbar-meta">
      <div class="meta-chip">
        <span>当前站点</span>
        <strong>{{ user.station }}</strong>
      </div>
      <div class="meta-chip">
        <span>系统时间</span>
        <strong>{{ currentTime }}</strong>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'PortalTopbar',
  props: {
    breadcrumb: {
      type: Object,
      default: () => ({})
    },
    notice: {
      type: String,
      default: ''
    },
    user: {
      type: Object,
      default: () => ({})
    },
    currentTime: {
      type: String,
      default: ''
    }
  }
};
</script>

<style scoped>
.content-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 18px 22px;
  border: 1px solid rgba(44, 131, 198, 0.28);
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(4, 37, 78, 0.88), rgba(2, 22, 51, 0.9));
}

.breadcrumb-line {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(168, 217, 247, 0.86);
  font-size: 15px;
}

.breadcrumb-line .is-current {
  color: #effbff;
  font-weight: 700;
}

.content-topbar p {
  margin: 10px 0 0;
  color: rgba(177, 216, 246, 0.68);
  font-size: 13px;
}

.content-topbar-meta {
  display: flex;
  gap: 12px;
}

.meta-chip {
  min-width: 160px;
  padding: 12px 14px;
  border: 1px solid rgba(50, 136, 201, 0.28);
  border-radius: 14px;
  background: rgba(6, 43, 86, 0.62);
}

.meta-chip span,
.meta-chip strong {
  display: block;
}

.meta-chip span {
  color: rgba(177, 216, 246, 0.66);
  font-size: 12px;
}

.meta-chip strong {
  margin-top: 8px;
  color: #eef9ff;
  font-size: 14px;
}

@media (max-width: 1200px) {
  .content-topbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .content-topbar-meta {
    width: 100%;
    flex-wrap: wrap;
  }
}

@media (max-width: 768px) {
  .content-topbar-meta {
    flex-direction: column;
  }

  .meta-chip {
    width: 100%;
  }
}
</style>

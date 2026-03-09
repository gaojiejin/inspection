<template>
  <div class="portal-video-grid">
    <article v-for="item in items" :key="item.title" class="portal-video-tile">
      <div class="portal-video-tile__bg"></div>
      <div class="portal-video-tile__scan"></div>
      <div class="portal-video-tile__info">
        <div>
          <div class="portal-video-tile__title">{{ item.title }}</div>
          <div class="portal-video-tile__meta">{{ item.meta }}</div>
        </div>
        <div class="portal-video-tile__footer">
          <span class="portal-video-tile__meta">{{ item.location }}</span>
          <portal-status-tag :text="item.status" :type="item.type || 'info'" />
        </div>
      </div>
    </article>
  </div>
</template>

<script>
import PortalStatusTag from './PortalStatusTag.vue';

export default {
  name: 'PortalVideoWall',
  components: {
    PortalStatusTag
  },
  props: {
    items: {
      type: Array,
      default: () => []
    }
  }
};
</script>

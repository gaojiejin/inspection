<template>
  <portal-page-renderer :page="pageConfig" :page-id="pageId" />
</template>

<script>
import PortalPageRenderer from '@/components/portal/PortalPageRenderer.vue';
import { getPageConfig } from '@/utils/portal';

export default {
  name: 'PortalRoutePage',
  components: {
    PortalPageRenderer
  },
  props: {
    pageId: {
      type: String,
      required: true
    }
  },
  computed: {
    sectionTitle() {
      const matched = this.$route.matched || [];
      return (matched[2] && matched[2].meta && matched[2].meta.title) || '';
    },
    pageTitle() {
      return (this.$route.meta && this.$route.meta.title) || this.pageId;
    },
    pageConfig() {
      return getPageConfig(this.pageId, {
        pageTitle: this.pageTitle,
        sectionTitle: this.sectionTitle
      });
    }
  }
};
</script>

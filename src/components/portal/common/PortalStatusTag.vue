<template>
  <span class="portal-status-tag" :class="'portal-status-tag--' + type">
    {{ text || $slots.default }}
  </span>
</template>

<script>
export default {
  name: 'PortalStatusTag',
  props: {
    text: {
      type: String,
      default: ''
    },
    type: {
      type: String,
      default: 'info'
    }
  }
};
</script>

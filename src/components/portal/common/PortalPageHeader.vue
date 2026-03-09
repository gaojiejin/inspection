<template>
  <div class="portal-page__head">
    <div class="portal-page__title-wrap">
      <span v-if="badge" class="portal-page__badge">{{ badge }}</span>
      <h2 class="portal-page__title">{{ title }}</h2>
      <p v-if="subtitle" class="portal-page__subtitle">{{ subtitle }}</p>
    </div>
    <div v-if="$slots.actions" class="portal-page__actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'PortalPageHeader',
  props: {
    badge: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    },
    subtitle: {
      type: String,
      default: ''
    }
  }
};
</script>

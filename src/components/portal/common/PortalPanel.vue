<template>
  <section class="portal-section">
    <header v-if="title || subtitle || $slots.toolbar" class="portal-section__head">
      <div>
        <h3 v-if="title" class="portal-section__title">{{ title }}</h3>
        <p v-if="subtitle" class="portal-section__subtitle">{{ subtitle }}</p>
      </div>
      <div v-if="$slots.toolbar" class="portal-section__toolbar">
        <slot name="toolbar" />
      </div>
    </header>
    <slot />
  </section>
</template>

<script>
export default {
  name: 'PortalPanel',
  props: {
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

<template>
  <div class="portal-kpi-grid">
    <article v-for="item in items" :key="item.label" class="portal-kpi-card">
      <span class="portal-kpi-card__label">{{ item.label }}</span>
      <div class="portal-kpi-card__value-row">
        <strong class="portal-kpi-card__value">{{ item.value }}</strong>
        <span v-if="item.unit" class="portal-kpi-card__unit">{{ item.unit }}</span>
      </div>
      <div v-if="item.meta" class="portal-kpi-card__meta">{{ item.meta }}</div>
    </article>
  </div>
</template>

<script>
export default {
  name: 'PortalMetricGrid',
  props: {
    items: {
      type: Array,
      default: () => []
    }
  }
};
</script>

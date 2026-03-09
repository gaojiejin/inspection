<template>
  <div class="portal-chart">
    <div>
      <div class="portal-chart__value">{{ value }}</div>
      <div v-if="legend" class="portal-chart__legend">{{ legend }}</div>
    </div>
    <svg class="portal-chart__svg" viewBox="0 0 420 160" preserveAspectRatio="none">
      <line v-for="line in gridLines" :key="line" class="portal-chart__grid-line" :x1="0" :x2="420" :y1="line" :y2="line" />
      <path class="portal-chart__area" :d="areaPath" />
      <polyline class="portal-chart__line" :points="polylinePoints" />
      <circle v-for="point in normalizedPoints" :key="point.x" class="portal-chart__dot" :cx="point.x" :cy="point.y" r="4" />
    </svg>
  </div>
</template>

<script>
export default {
  name: 'PortalMiniChart',
  props: {
    value: {
      type: String,
      default: '--'
    },
    legend: {
      type: String,
      default: ''
    },
    points: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    gridLines() {
      return [24, 56, 88, 120, 152];
    },
    normalizedPoints() {
      const raw = this.points.length ? this.points : [12, 18, 26, 20, 34, 29, 42];
      const max = Math.max.apply(null, raw);
      const min = Math.min.apply(null, raw);
      const span = max === min ? 1 : max - min;
      return raw.map((item, index) => {
        const x = raw.length === 1 ? 210 : index * (420 / (raw.length - 1));
        const y = 132 - ((item - min) / span) * 92;
        return { x, y };
      });
    },
    polylinePoints() {
      return this.normalizedPoints.map((point) => `${point.x},${point.y}`).join(' ');
    },
    areaPath() {
      if (!this.normalizedPoints.length) {
        return '';
      }

      const first = this.normalizedPoints[0];
      const last = this.normalizedPoints[this.normalizedPoints.length - 1];
      const middle = this.normalizedPoints.map((point) => `${point.x},${point.y}`).join(' L ');
      return `M ${first.x},152 L ${middle} L ${last.x},152 Z`;
    }
  }
};
</script>

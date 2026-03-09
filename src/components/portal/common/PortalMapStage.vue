<template>
  <div class="portal-stage" :class="'portal-stage--' + variant">
    <div class="portal-stage__overlay"></div>

    <template v-if="variant === 'earth'">
      <div class="portal-stage__earth">
        <div class="portal-stage__network"></div>
      </div>
    </template>

    <template v-else-if="variant === 'station'">
      <div class="portal-stage__station">
        <div class="portal-stage__station-tower"></div>
        <div class="portal-stage__station-block"></div>
        <div class="portal-stage__station-tank"></div>
        <div class="portal-stage__station-stack"></div>
      </div>
      <div class="portal-stage__floor"></div>
    </template>

    <template v-for="marker in markers">
      <span
        :key="marker.name + '-point'"
        class="portal-stage__marker"
        :style="markerStyle(marker)"
      ></span>
      <span
        :key="marker.name + '-label'"
        class="portal-stage__label"
        :style="labelStyle(marker)"
      >
        {{ marker.name }}
      </span>
    </template>
  </div>
</template>

<script>
export default {
  name: 'PortalMapStage',
  props: {
    variant: {
      type: String,
      default: 'terrain'
    },
    markers: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    markerStyle(marker) {
      return {
        left: marker.left,
        top: marker.top
      };
    },
    labelStyle(marker) {
      return {
        left: marker.left,
        top: marker.labelTop || `calc(${marker.top} + 22px)`
      };
    }
  }
};
</script>

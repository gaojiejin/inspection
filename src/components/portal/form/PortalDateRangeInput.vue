<template>
  <el-date-picker
    class="portal-control portal-control--daterange"
    :value="value"
    type="daterange"
    range-separator="-"
    value-format="yyyy-MM-dd"
    v-bind="$attrs"
    v-on="forwardedListeners"
    @input="$emit('input', $event)"
    @change="$emit('change', $event)"
    @blur="$emit('blur', $event)"
    @focus="$emit('focus', $event)"
  />
</template>

<script>
export default {
  name: 'PortalDateRangeInput',
  inheritAttrs: false,
  props: {
    value: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    forwardedListeners() {
      const listeners = Object.assign({}, this.$listeners);
      delete listeners.input;
      delete listeners.change;
      delete listeners.blur;
      delete listeners.focus;
      return listeners;
    }
  }
};
</script>

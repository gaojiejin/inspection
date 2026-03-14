<template>
  <el-select
    class="portal-control portal-control--select"
    :value="value"
    v-bind="$attrs"
    v-on="forwardedListeners"
    @input="$emit('input', $event)"
    @change="$emit('change', $event)"
    @clear="$emit('clear')"
    @visible-change="$emit('visible-change', $event)"
  >
    <el-option
      v-for="option in options"
      :key="optionKey(option)"
      :label="optionLabel(option)"
      :value="optionValue(option)"
    />
  </el-select>
</template>

<script>
export default {
  name: 'PortalSelectInput',
  inheritAttrs: false,
  props: {
    value: {
      type: [String, Number, Boolean],
      default: ''
    },
    options: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    forwardedListeners() {
      const listeners = Object.assign({}, this.$listeners);
      delete listeners.input;
      delete listeners.change;
      delete listeners.clear;
      delete listeners['visible-change'];
      return listeners;
    }
  },
  methods: {
    optionKey(option) {
      return typeof option === 'object' ? String(option.value) : String(option);
    },
    optionLabel(option) {
      return typeof option === 'object' ? option.label : option;
    },
    optionValue(option) {
      return typeof option === 'object' ? option.value : option;
    }
  }
};
</script>

<template>
  <el-input
    class="portal-control portal-control--input"
    :value="value"
    v-bind="$attrs"
    v-on="forwardedListeners"
    @input="$emit('input', $event)"
    @change="$emit('change', $event)"
    @blur="$emit('blur', $event)"
    @focus="$emit('focus', $event)"
    @clear="$emit('clear')"
  />
</template>

<script>
export default {
  name: 'PortalTextInput',
  inheritAttrs: false,
  props: {
    value: {
      type: [String, Number],
      default: ''
    }
  },
  computed: {
    forwardedListeners() {
      const listeners = Object.assign({}, this.$listeners);
      delete listeners.input;
      delete listeners.change;
      delete listeners.blur;
      delete listeners.focus;
      delete listeners.clear;
      return listeners;
    }
  }
};
</script>

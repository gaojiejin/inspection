<template>
  <div class="portal-form-field" :class="fieldClass">
    <label v-if="label" class="portal-form-field__label">
      <span v-if="required" class="portal-form-field__required">*</span>
      {{ label }}
    </label>
    <div class="portal-form-field__control">
      <slot />
    </div>
    <div v-if="hint" class="portal-form-field__hint">{{ hint }}</div>
  </div>
</template>

<script>
export default {
  name: 'PortalFormField',
  props: {
    label: {
      type: String,
      default: ''
    },
    required: {
      type: Boolean,
      default: false
    },
    hint: {
      type: String,
      default: ''
    },
    inline: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    fieldClass() {
      return {
        'portal-form-field--inline': this.inline
      };
    }
  }
};
</script>

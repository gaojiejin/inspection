<template>
  <el-dialog
    :visible="visible"
    :width="width"
    :append-to-body="appendToBody"
    :close-on-click-modal="closeOnClickModal"
    :close-on-press-escape="closeOnPressEscape"
    :destroy-on-close="destroyOnClose"
    custom-class="portal-shell-dialog"
    @update:visible="handleVisibleChange"
    @close="handleClose"
  >
    <div slot="title" class="portal-shell-dialog__titlebar">
      <div class="portal-shell-dialog__title-mark"></div>
      <div class="portal-shell-dialog__title-text">{{ title }}</div>
      <div class="portal-shell-dialog__title-line"></div>
    </div>

    <div class="portal-shell-dialog__body-wrap">
      <slot />
    </div>

    <div v-if="showFooter" class="portal-shell-dialog__footer">
      <slot name="footer">
        <button type="button" class="portal-dialog-btn portal-dialog-btn--primary" @click="$emit('confirm')">
          {{ confirmText }}
        </button>
        <button type="button" class="portal-dialog-btn portal-dialog-btn--ghost" @click="handleClose">
          {{ cancelText }}
        </button>
      </slot>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: 'PortalDialog',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ''
    },
    width: {
      type: String,
      default: '760px'
    },
    appendToBody: {
      type: Boolean,
      default: true
    },
    closeOnClickModal: {
      type: Boolean,
      default: false
    },
    closeOnPressEscape: {
      type: Boolean,
      default: true
    },
    destroyOnClose: {
      type: Boolean,
      default: false
    },
    showFooter: {
      type: Boolean,
      default: true
    },
    confirmText: {
      type: String,
      default: '确定'
    },
    cancelText: {
      type: String,
      default: '取消'
    }
  },
  methods: {
    handleVisibleChange(value) {
      this.$emit('update:visible', value);
    },
    handleClose() {
      this.$emit('update:visible', false);
      this.$emit('close');
    }
  }
};
</script>

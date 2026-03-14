<template>
  <portal-dialog
    :visible.sync="dialogVisible"
    :title="title"
    width="760px"
    @confirm="handleConfirm"
    @close="handleCancel"
  >
    <div class="plan-form-dialog">
      <section class="plan-form-dialog__section">
        <h3 class="plan-form-dialog__section-title">基础信息</h3>
        <div class="plan-form-dialog__grid">
          <portal-form-field label="站点名称" required>
            <portal-select-input
              v-model="form.stationName"
              :options="stationOptions"
              placeholder="请选择站点名称"
              clearable
            />
          </portal-form-field>

          <portal-form-field label="计划类型" required>
            <portal-select-input
              v-model="form.planType"
              :options="planTypeOptions"
              placeholder="请选择计划类型"
              clearable
            />
          </portal-form-field>

          <portal-form-field label="计划名称" required>
            <portal-text-input
              v-model.trim="form.planName"
              placeholder="请输入计划名称"
              clearable
            />
          </portal-form-field>

          <portal-form-field label="工作负责人" required>
            <portal-select-input
              v-model="form.owner"
              :options="ownerOptions"
              placeholder="请选择工作负责人"
              clearable
            />
          </portal-form-field>
        </div>
      </section>

      <section class="plan-form-dialog__section">
        <h3 class="plan-form-dialog__section-title">执行配置</h3>
        <div class="plan-form-dialog__grid">
          <portal-form-field label="巡视类型" required>
            <portal-select-input
              v-model="form.inspectType"
              :options="inspectTypeOptions"
              placeholder="请选择巡视类型"
              clearable
            />
          </portal-form-field>

          <portal-form-field label="执行周期" required>
            <portal-select-input
              v-model="form.executeCycle"
              :options="executeCycleOptions"
              placeholder="请选择执行周期"
              clearable
            />
          </portal-form-field>

          <portal-form-field label="巡视时间" required class="plan-form-dialog__full">
            <portal-text-input
              v-model.trim="form.patrolTime"
              placeholder="请输入巡视时间，例如 2025-11-06 08:00"
              clearable
            />
          </portal-form-field>
        </div>
      </section>
    </div>
  </portal-dialog>
</template>

<script>
import PortalDialog from '@/components/portal/common/PortalDialog.vue';
import PortalFormField from '@/components/portal/form/PortalFormField.vue';
import PortalSelectInput from '@/components/portal/form/PortalSelectInput.vue';
import PortalTextInput from '@/components/portal/form/PortalTextInput.vue';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function resolveOptionValue(option) {
  return typeof option === 'object' ? option.value : option;
}

export default {
  name: 'PlanFormDialog',
  components: {
    PortalDialog,
    PortalFormField,
    PortalSelectInput,
    PortalTextInput
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: '新增计划'
    },
    stationOptions: {
      type: Array,
      default: () => []
    },
    planTypeOptions: {
      type: Array,
      default: () => []
    },
    ownerOptions: {
      type: Array,
      default: () => []
    },
    inspectTypeOptions: {
      type: Array,
      default: () => []
    },
    executeCycleOptions: {
      type: Array,
      default: () => []
    },
    seed: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      dialogVisible: this.visible,
      form: this.createEmptyForm()
    };
  },
  watch: {
    visible: {
      immediate: true,
      handler(value) {
        this.dialogVisible = value;
        if (value) {
          this.resetForm();
        }
      }
    },
    dialogVisible(value) {
      this.$emit('update:visible', value);
    },
    seed: {
      deep: true,
      handler() {
        if (this.dialogVisible) {
          this.resetForm();
        }
      }
    }
  },
  methods: {
    createEmptyForm() {
      return {
        stationName: resolveOptionValue(this.stationOptions[0] || '') || '',
        planType: resolveOptionValue(this.planTypeOptions[0] || '') || '',
        planName: '',
        owner: resolveOptionValue(this.ownerOptions[0] || '') || '',
        inspectType: resolveOptionValue(this.inspectTypeOptions[0] || '') || '',
        executeCycle: resolveOptionValue(this.executeCycleOptions[0] || '') || '',
        patrolTime: ''
      };
    },
    resetForm() {
      this.form = Object.assign(this.createEmptyForm(), clone(this.seed || {}));
    },
    handleConfirm() {
      if (!this.form.stationName || !this.form.planType || !this.form.planName || !this.form.owner || !this.form.inspectType || !this.form.executeCycle || !this.form.patrolTime) {
        this.$message.warning('请先完善新增计划信息');
        return;
      }

      this.$emit('submit', Object.assign({}, this.form));
      this.dialogVisible = false;
      this.$message.success('计划已新增');
    },
    handleCancel() {
      this.dialogVisible = false;
    }
  }
};
</script>

<style scoped>
.plan-form-dialog {
  display: grid;
  gap: 20px;
  padding-top: 4px;
}

.plan-form-dialog__section {
  position: relative;
  overflow: hidden;
  display: grid;
  gap: 16px;
  padding: 18px 18px 16px;
  border: 1px solid rgba(55, 146, 212, 0.24);
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(8, 56, 108, 0.22), rgba(4, 32, 67, 0.34));
  box-shadow: inset 0 1px 0 rgba(129, 222, 255, 0.06), inset 0 0 26px rgba(48, 168, 238, 0.05);
}

.plan-form-dialog__section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 18px;
  right: 18px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(116, 224, 255, 0.84), transparent);
}

.plan-form-dialog__section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: #f0fbff;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.plan-form-dialog__section-title::before {
  content: '';
  width: 10px;
  height: 10px;
  border-radius: 2px;
  background: linear-gradient(180deg, #57d7ff, #1a86ef);
  box-shadow: 0 0 12px rgba(75, 199, 255, 0.42);
  transform: rotate(45deg);
}

.plan-form-dialog__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 22px;
}

.plan-form-dialog__full {
  grid-column: 1 / -1;
}

::v-deep .plan-form-dialog .portal-form-field__label {
  color: rgba(215, 240, 252, 0.92);
  font-size: 13px;
  letter-spacing: 0.4px;
}

::v-deep .plan-form-dialog .portal-form-field__required {
  color: #ff8a92;
}

::v-deep .plan-form-dialog .portal-form-field__hint {
  color: rgba(161, 204, 232, 0.64);
}

@media (max-width: 900px) {
  .plan-form-dialog__grid {
    grid-template-columns: 1fr;
  }

  .plan-form-dialog__full {
    grid-column: auto;
  }
}
</style>


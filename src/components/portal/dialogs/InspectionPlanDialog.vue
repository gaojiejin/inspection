<template>
  <portal-dialog
    :visible.sync="dialogVisible"
    :title="title"
    width="860px"
    @confirm="handleConfirm"
    @close="handleCancel"
  >
    <div class="inspection-plan-dialog">
      <div class="inspection-plan-dialog__tabs">
        <span v-for="item in tabs" :key="item" class="inspection-plan-dialog__tab">{{ item }}</span>
      </div>

      <section class="inspection-plan-dialog__section">
        <h3 class="inspection-plan-dialog__section-title">基础信息</h3>
        <div class="inspection-plan-dialog__grid">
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
              v-model="form.planName"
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

      <section class="inspection-plan-dialog__section">
        <h3 class="inspection-plan-dialog__section-title">巡视规则</h3>
        <div class="inspection-plan-dialog__grid">
          <portal-form-field label="执行周期" required>
            <portal-select-input
              v-model="form.executePeriod"
              :options="executePeriodOptions"
              placeholder="请选择执行周期"
              clearable
            />
          </portal-form-field>

          <portal-form-field label="机场名称" required hint="请选择机场名称">
            <portal-select-input
              v-model="form.airportName"
              :options="airportOptions"
              placeholder="请选择机场名称"
              clearable
            />
          </portal-form-field>

          <portal-form-field label="是否返回原机场">
            <portal-select-input
              v-model="form.returnToAirport"
              :options="returnOptions"
              placeholder="请选择是否返回原机场"
              clearable
            />
          </portal-form-field>
        </div>
      </section>

      <section class="inspection-plan-dialog__section">
        <h3 class="inspection-plan-dialog__section-title">巡视对象</h3>
        <div class="inspection-plan-dialog__target-row">
          <div class="inspection-plan-dialog__target-select">
            <portal-form-field label="巡视对象类型" required>
              <portal-select-input
                v-model="form.targetType"
                :options="targetTypeOptions"
                placeholder="请选择巡视对象类型"
                clearable
              />
            </portal-form-field>
          </div>
          <button type="button" class="portal-btn portal-btn--primary inspection-plan-dialog__add-btn" @click="handleAddTarget">
            添加巡视对象
          </button>
        </div>

        <el-table
          :data="targetRows"
          class="portal-dark-table portal-dialog-table"
          style="width: 100%;"
          empty-text="暂无数据"
        >
          <el-table-column type="index" label="序号" width="74" />
          <el-table-column prop="deviceType" label="巡视设备类型" min-width="180" />
          <el-table-column prop="deviceName" label="设备名称" min-width="220" />
          <el-table-column label="操作" width="120">
            <template slot-scope="scope">
              <button type="button" class="portal-action-btn portal-action-btn--red" @click="removeTarget(scope.$index)">
                删除
              </button>
            </template>
          </el-table-column>
        </el-table>
      </section>
    </div>
  </portal-dialog>
</template>

<script>
import PortalDialog from '@/components/portal/common/PortalDialog.vue';
import PortalFormField from '@/components/portal/form/PortalFormField.vue';
import PortalSelectInput from '@/components/portal/form/PortalSelectInput.vue';
import PortalTextInput from '@/components/portal/form/PortalTextInput.vue';

function createDefaultForm() {
  return {
    stationName: '青海区域公司 / 110kV仁佳光伏电站',
    planType: '临时计划',
    planName: 'Rj-',
    owner: '',
    executePeriod: '',
    airportName: '',
    returnToAirport: '是',
    targetType: ''
  };
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export default {
  name: 'InspectionPlanDialog',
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
    seed: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      dialogVisible: this.visible,
      tabs: ['计划信息', '巡视规则', '巡视对象配置'],
      stationOptions: [
        '青海区域公司 / 110kV仁佳光伏电站',
        '共和光伏一站 / 升压区',
        '格尔木储能站 / 主变区域'
      ],
      planTypeOptions: ['临时计划', '日计划', '周计划', '月计划'],
      ownerOptions: ['张旭晨', '王维', '李强', '刘雪'],
      executePeriodOptions: ['每日一次', '每日两次', '每周一次', '按需执行'],
      airportOptions: ['仁佳一号机场', '共和北区机场', '格尔木储能机库'],
      returnOptions: ['是', '否'],
      targetTypeOptions: ['逆变器区域', '主变压器', '组件方阵', '储能仓', '门禁及围栏'],
      targetDeviceMap: {
        '逆变器区域': ['RJ71', 'RJ66', 'INV-09'],
        '主变压器': ['主变 T1', '主变 T2'],
        '组件方阵': ['G02 组串区', '北区方阵 B11'],
        '储能仓': ['ESS-B08', 'ESS-C12'],
        '门禁及围栏': ['Gate-02', '围栏北门']
      },
      form: createDefaultForm(),
      targetRows: []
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
    resetForm() {
      const payload = Object.assign(createDefaultForm(), clone(this.seed || {}));
      this.form = payload;
      this.targetRows = clone(payload.targetRows || []);
    },
    handleAddTarget() {
      if (!this.form.targetType) {
        this.$message.warning('请先选择巡视对象类型');
        return;
      }

      const devicePool = this.targetDeviceMap[this.form.targetType] || ['默认设备'];
      const deviceName = devicePool[this.targetRows.length % devicePool.length];
      this.targetRows.push({
        deviceType: this.form.targetType,
        deviceName
      });
      this.$message.success('巡视对象已添加');
    },
    removeTarget(index) {
      this.targetRows.splice(index, 1);
      this.$message.info('巡视对象已删除');
    },
    handleConfirm() {
      if (!this.form.stationName || !this.form.planType || !this.form.planName || !this.form.owner) {
        this.$message.warning('请先完善基础信息');
        return;
      }

      const payload = Object.assign({}, this.form, {
        targetRows: clone(this.targetRows)
      });

      this.$emit('submit', payload);
      this.dialogVisible = false;
      this.$message.success('计划信息已暂存');
    },
    handleCancel() {
      this.dialogVisible = false;
    }
  }
};
</script>

<style scoped>
.inspection-plan-dialog {
  display: grid;
  gap: 18px;
}

.inspection-plan-dialog__tabs {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 2px 0 8px;
  color: rgba(150, 204, 238, 0.34);
  font-size: 14px;
}

.inspection-plan-dialog__tab {
  position: relative;
}

.inspection-plan-dialog__tab:first-child {
  color: rgba(219, 244, 255, 0.56);
}

.inspection-plan-dialog__section {
  display: grid;
  gap: 14px;
}

.inspection-plan-dialog__section-title {
  margin: 0;
  color: #f0fbff;
  font-size: 18px;
  font-weight: 700;
}

.inspection-plan-dialog__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px 22px;
}

.inspection-plan-dialog__target-row {
  display: flex;
  align-items: flex-end;
  gap: 12px;
}

.inspection-plan-dialog__target-select {
  flex: 1;
}

.inspection-plan-dialog__add-btn {
  min-width: 122px;
}

@media (max-width: 900px) {
  .inspection-plan-dialog__grid {
    grid-template-columns: 1fr;
  }

  .inspection-plan-dialog__target-row {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>

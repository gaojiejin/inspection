<template>
  <div class="inspection-plan-board">
    <section class="inspection-plan-board__panel inspection-plan-board__panel--query">
      <div class="inspection-plan-board__filters">
        <div class="inspection-plan-board__field">
          <label>站点名称</label>
          <portal-select-input
            v-model="queryForm.station"
            class="inspection-plan-board__control"
            :options="stationOptions"
            placeholder="请选择站点名称"
            clearable
          />
        </div>

        <div class="inspection-plan-board__field">
          <label>计划类型</label>
          <portal-select-input
            v-model="queryForm.planType"
            class="inspection-plan-board__control"
            :options="planTypeOptions"
            placeholder="请选择计划类型"
            clearable
          />
        </div>

        <div class="inspection-plan-board__field">
          <label>计划名称</label>
          <portal-text-input
            v-model.trim="queryForm.planName"
            class="inspection-plan-board__control"
            placeholder="请输入计划名称"
            clearable
          />
        </div>

        <div class="inspection-plan-board__field inspection-plan-board__field--time">
          <label>巡视时间</label>
          <portal-date-range-input
            v-model="queryForm.patrolTime"
            class="inspection-plan-board__control"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
          />
        </div>
      </div>

      <div class="inspection-plan-board__toolbar">
        <div class="inspection-plan-board__toolbar-left">
          <button type="button" class="portal-btn portal-btn--primary" @click="openAddDialog">
            新增
          </button>
        </div>

        <div class="inspection-plan-board__toolbar-right">
          <button type="button" class="portal-btn portal-btn--primary" @click="handleSearch">
            <i class="el-icon-search"></i>
            查询
          </button>
          <button type="button" class="portal-btn portal-btn--ghost" @click="handleReset">
            <i class="el-icon-refresh-right"></i>
            重置
          </button>
        </div>
      </div>
    </section>

    <section class="inspection-plan-board__panel inspection-plan-board__panel--table">
      <el-table
        :data="pagedRows"
        class="portal-dark-table inspection-plan-board__table"
        style="width: 100%;"
        empty-text="暂无数据"
      >
        <el-table-column type="index" label="序号" width="60" :index="indexMethod" align="center" header-align="center" />
        <el-table-column prop="stationName" label="站点名称" min-width="150" show-overflow-tooltip align="center" header-align="center" />
        <el-table-column prop="planType" label="计划类型" min-width="100" align="center" header-align="center" />
        <el-table-column prop="planName" label="计划名称" min-width="110" show-overflow-tooltip align="center" header-align="center" />
        <el-table-column prop="owner" label="工作负责人" min-width="100" align="center" header-align="center" />
        <el-table-column prop="inspectType" label="巡视类型" min-width="110" align="center" header-align="center" />
        <el-table-column prop="executeCycle" label="执行周期" min-width="100" align="center" header-align="center" />
        <el-table-column prop="patrolTime" label="巡检时间" min-width="150" align="center" header-align="center" />
        <el-table-column label="操作" width="272" align="center" header-align="center" class-name="inspection-plan-board__operation-column">
          <template slot-scope="scope">
            <div class="inspection-plan-board__action-group">
              <button type="button" class="portal-action-btn portal-action-btn--blue" @click="openDetail(scope.row)">
                查看
              </button>
              <button
                v-for="action in scope.row.actions"
                :key="action.label"
                type="button"
                class="portal-action-btn"
                :class="action.className"
                @click="handleRowAction(action, scope.row)"
              >
                {{ action.label }}
              </button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div class="inspection-plan-board__pagination-wrap">
        <el-pagination
          :current-page.sync="pagination.currentPage"
          :page-size.sync="pagination.pageSize"
          :page-sizes="pagination.pageSizes"
          :total="filteredRows.length"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="handleCurrentChange"
          @size-change="handleSizeChange"
        />
      </div>
    </section>

    <plan-form-dialog
      :visible.sync="dialogVisible"
      :title="dialogTitle"
      :station-options="resolvedDialogStationOptions"
      :plan-type-options="planTypeOptions"
      :owner-options="ownerOptions"
      :inspect-type-options="inspectTypeOptions"
      :execute-cycle-options="executeCycleOptions"
      @submit="handleDialogSubmit"
    />

    <portal-dialog
      :visible.sync="detailVisible"
      :title="detailTitle"
      width="720px"
      :show-footer="false"
    >
      <div class="inspection-plan-board__detail-grid">
        <article v-for="item in detailFields" :key="item.label" class="portal-data-card">
          <div class="portal-data-card__head">
            <span class="portal-data-card__label">{{ item.label }}</span>
            <span class="portal-data-card__value">{{ item.value }}</span>
          </div>
        </article>
      </div>
    </portal-dialog>

    <portal-dialog
      :visible.sync="reasonVisible"
      title="终止理由"
      width="520px"
      :show-footer="false"
    >
      <div class="inspection-plan-board__reason-box">
        <div class="inspection-plan-board__reason-title">{{ reasonRow ? reasonRow.planName : '--' }}</div>
        <p class="inspection-plan-board__reason-text">{{ reasonText }}</p>
      </div>
    </portal-dialog>
  </div>
</template>

<script>
import PlanFormDialog from '@/components/portal/dialogs/PlanFormDialog.vue';
import PortalDateRangeInput from '@/components/portal/form/PortalDateRangeInput.vue';
import PortalDialog from '@/components/portal/common/PortalDialog.vue';
import PortalSelectInput from '@/components/portal/form/PortalSelectInput.vue';
import PortalTextInput from '@/components/portal/form/PortalTextInput.vue';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function buildActions(mode) {
  const record = { label: '巡视记录', className: 'portal-action-btn--gold' };
  if (mode === 'terminated') {
    return [
      { label: '终止理由', className: 'portal-action-btn--gold', type: 'reason' },
      record
    ];
  }

  if (mode === 'simple') {
    return [record];
  }

  return [
    { label: '终止', className: 'portal-action-btn--red', type: 'terminate' },
    record
  ];
}

function normalizeRow(row) {
  const payload = Object.assign({}, row);
  payload.actions = clone(row.actions || buildActions(row.actionMode || 'simple'));
  return payload;
}

function createQueryForm(defaultStation) {
  return {
    station: defaultStation || '',
    planType: '',
    planName: '',
    patrolTime: []
  };
}

function optionValue(option) {
  return typeof option === 'object' ? option.value : option;
}

export default {
  name: 'InspectionPlanBoard',
  components: {
    PlanFormDialog,
    PortalDateRangeInput,
    PortalDialog,
    PortalSelectInput,
    PortalTextInput
  },
  props: {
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
    dialogStationOptions: {
      type: Array,
      default: () => []
    },
    initialRows: {
      type: Array,
      default: () => []
    },
    detailTitle: {
      type: String,
      default: '巡视计划详情'
    },
    defaultPatrolTime: {
      type: String,
      default: '2025-11-06 18:00'
    }
  },
  data() {
    const defaultStation = optionValue(this.stationOptions[0] || '');
    const rows = this.initialRows.map(normalizeRow);
    return {
      queryForm: createQueryForm(defaultStation),
      appliedQuery: createQueryForm(defaultStation),
      allRows: rows,
      pagination: {
        currentPage: 1,
        pageSize: 10,
        pageSizes: [10, 20, 30]
      },
      dialogVisible: false,
      dialogTitle: '新增计划',
      detailVisible: false,
      detailRow: null,
      reasonVisible: false,
      reasonRow: null,
      nextPlanNo: rows.length + 1
    };
  },
  computed: {
    resolvedDialogStationOptions() {
      if (this.dialogStationOptions.length) {
        return this.dialogStationOptions;
      }

      const seen = {};
      return this.allRows.reduce((items, row) => {
        const label = row.company ? `${row.company} / ${row.stationName}` : row.stationName;
        if (!seen[label]) {
          seen[label] = true;
          items.push(label);
        }
        return items;
      }, []);
    },
    filteredRows() {
      return this.allRows.filter((row) => {
        if (this.appliedQuery.station && row.company !== this.appliedQuery.station) {
          return false;
        }

        if (this.appliedQuery.planType && row.planType !== this.appliedQuery.planType) {
          return false;
        }

        if (this.appliedQuery.planName) {
          const keyword = this.appliedQuery.planName.toLowerCase();
          if (!String(row.planName || '').toLowerCase().includes(keyword)) {
            return false;
          }
        }

        if (Array.isArray(this.appliedQuery.patrolTime) && this.appliedQuery.patrolTime.length === 2) {
          const dateText = String(row.patrolTime || '').slice(0, 10);
          if (!dateText || dateText < this.appliedQuery.patrolTime[0] || dateText > this.appliedQuery.patrolTime[1]) {
            return false;
          }
        }

        return true;
      });
    },
    pagedRows() {
      const start = (this.pagination.currentPage - 1) * this.pagination.pageSize;
      return this.filteredRows.slice(start, start + this.pagination.pageSize);
    },
    detailFields() {
      if (!this.detailRow) {
        return [];
      }

      return [
        { label: '站点名称', value: this.detailRow.stationName },
        { label: '计划类型', value: this.detailRow.planType },
        { label: '计划名称', value: this.detailRow.planName },
        { label: '工作负责人', value: this.detailRow.owner },
        { label: '巡视类型', value: this.detailRow.inspectType },
        { label: '执行周期', value: this.detailRow.executeCycle },
        { label: '巡检时间', value: this.detailRow.patrolTime },
        { label: '所属单位', value: this.detailRow.company }
      ];
    },
    reasonText() {
      return (this.reasonRow && this.reasonRow.stopReason) || '该计划暂无终止理由。';
    }
  },
  methods: {
    handleSearch() {
      this.appliedQuery = clone(this.queryForm);
      this.pagination.currentPage = 1;
    },
    handleReset() {
      const defaultStation = optionValue(this.stationOptions[0] || '');
      this.queryForm = createQueryForm(defaultStation);
      this.appliedQuery = clone(this.queryForm);
      this.pagination.currentPage = 1;
    },
    handleCurrentChange(page) {
      this.pagination.currentPage = page;
    },
    handleSizeChange(size) {
      this.pagination.pageSize = size;
      this.pagination.currentPage = 1;
    },
    indexMethod(index) {
      return (this.pagination.currentPage - 1) * this.pagination.pageSize + index + 1;
    },
    openAddDialog() {
      this.dialogTitle = '新增计划';
      this.dialogVisible = true;
    },
    handleDialogSubmit(form) {
      const stationText = String(form.stationName || '');
      const parts = stationText.split(' / ');
      const company = parts.length > 1 ? parts[0] : (optionValue(this.stationOptions[0] || '') || '青海区域公司');
      const stationName = parts.length > 1 ? parts.slice(1).join(' / ') : stationText || '未命名场站';

      this.allRows.unshift(normalizeRow({
        company,
        stationName,
        planType: form.planType,
        planName: form.planName,
        owner: form.owner,
        inspectType: form.inspectType,
        executeCycle: form.executeCycle,
        patrolTime: form.patrolTime || this.defaultPatrolTime,
        actionMode: 'default'
      }));

      this.appliedQuery = clone(this.queryForm);
      this.pagination.currentPage = 1;
      this.nextPlanNo += 1;
    },
    openDetail(row) {
      this.detailRow = row;
      this.detailVisible = true;
    },
    handleRowAction(action, row) {
      if (action.type === 'terminate') {
        row.actions = buildActions('terminated');
        row.stopReason = '现场条件不满足执行要求，当前计划已终止并等待重新安排。';
        this.$message.warning('该计划已终止');
        return;
      }

      if (action.type === 'reason') {
        this.reasonRow = row;
        this.reasonVisible = true;
        return;
      }

      if (action.label === '巡视记录') {
        this.$message.success(`已打开 ${row.planName} 的巡视记录`);
      }
    }
  }
};
</script>

<style>
.inspection-plan-board {
  display: grid;
  gap: 18px;
  min-height: 0;
}

.inspection-plan-board__panel {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(38, 122, 196, 0.36);
  border-radius: 18px;
  background:
    linear-gradient(180deg, rgba(5, 38, 80, 0.94), rgba(2, 21, 52, 0.98)),
    radial-gradient(circle at top right, rgba(70, 183, 255, 0.1), transparent 30%);
  box-shadow:
    inset 0 0 42px rgba(18, 114, 192, 0.08),
    inset 0 1px 0 rgba(141, 224, 255, 0.08),
    0 16px 36px rgba(0, 12, 32, 0.24);
  backdrop-filter: blur(12px);
}

.inspection-plan-board__panel::before {
  content: '';
  position: absolute;
  top: 0;
  left: 24px;
  right: 24px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(111, 230, 255, 0.86), transparent);
  pointer-events: none;
}

.inspection-plan-board__panel::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 18% 0%, rgba(56, 175, 241, 0.08), transparent 26%),
    linear-gradient(135deg, rgba(255, 255, 255, 0.03), transparent 28%);
  pointer-events: none;
}

.inspection-plan-board__panel--query {
  padding: 22px 22px 18px;
}

.inspection-plan-board__panel--table {
  padding: 12px 12px 10px;
}

.inspection-plan-board__filters {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(240px, 1.15fr) minmax(220px, 0.9fr) minmax(260px, 1fr) minmax(340px, 1.55fr);
  gap: 16px 18px;
  align-items: center;
}

.inspection-plan-board__field {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  min-height: 58px;
  padding: 10px 14px;
  border: 1px solid rgba(52, 136, 201, 0.22);
  border-radius: 14px;
  background: linear-gradient(180deg, rgba(8, 55, 108, 0.34), rgba(4, 34, 73, 0.24));
  box-shadow: inset 0 0 24px rgba(45, 163, 235, 0.06);
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.inspection-plan-board__field:hover {
  border-color: rgba(97, 197, 247, 0.36);
  box-shadow: inset 0 0 28px rgba(45, 163, 235, 0.12), 0 10px 18px rgba(2, 17, 42, 0.12);
  transform: translateY(-1px);
}

.inspection-plan-board__field label {
  flex: 0 0 72px;
  color: rgba(197, 232, 248, 0.88);
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.5px;
  text-shadow: 0 0 10px rgba(52, 183, 235, 0.12);
}

.inspection-plan-board__field--time label {
  flex-basis: 58px;
}

.inspection-plan-board__field--time {
  padding-right: 10px;
}

.inspection-plan-board__control,
.inspection-plan-board__field .portal-control,
.inspection-plan-board__field .portal-control.el-select,
.inspection-plan-board__field .portal-control.el-input,
.inspection-plan-board__field .portal-control.el-date-editor {
  flex: 1 1 auto;
  min-width: 0;
  width: auto !important;
}

.inspection-plan-board__toolbar {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid rgba(74, 160, 220, 0.18);
}

.inspection-plan-board__toolbar-left,
.inspection-plan-board__toolbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.inspection-plan-board__toolbar .portal-btn {
  min-width: 96px;
  height: 40px;
  border-radius: 4px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 10px 22px rgba(5, 21, 48, 0.22);
}

.inspection-plan-board__toolbar .portal-btn--ghost {
  background: linear-gradient(180deg, rgba(98, 140, 168, 0.94), rgba(71, 100, 122, 0.92));
}

.inspection-plan-board__toolbar-right .portal-btn i {
  margin-right: 4px;
}

.inspection-plan-board__table {
  overflow: hidden;
  border: 1px solid rgba(50, 135, 196, 0.24);
  border-radius: 0;
  background: rgba(4, 35, 78, 0.52);
  box-shadow:
    inset 0 1px 0 rgba(127, 214, 255, 0.08),
    0 14px 28px rgba(0, 13, 34, 0.16);
}

.inspection-plan-board__table .cell {
  white-space: nowrap;
}

.inspection-plan-board__action-group {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex-wrap: nowrap;
  white-space: nowrap;
}

.inspection-plan-board__action-group .portal-action-btn {
  min-width: 54px;
  height: 28px;
  padding: 0 10px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 28px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 8px 16px rgba(3, 18, 40, 0.18);
  white-space: nowrap;
}

.inspection-plan-board__pagination-wrap {
  display: flex;
  justify-content: center;
  margin-top: 10px;
  padding: 14px 12px 4px;
  border-top: 1px solid rgba(65, 142, 200, 0.16);
  background: linear-gradient(180deg, rgba(7, 42, 82, 0.18), rgba(4, 30, 65, 0.02));
}

.inspection-plan-board__detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.inspection-plan-board__reason-box {
  padding: 12px 4px 6px;
}

.inspection-plan-board__reason-title {
  color: #f1fbff;
  font-size: 18px;
  font-weight: 700;
}

.inspection-plan-board__reason-text {
  margin: 14px 0 0;
  color: rgba(201, 232, 248, 0.82);
  font-size: 14px;
  line-height: 1.9;
}

.inspection-plan-board__detail-grid .portal-data-card,
.inspection-plan-board__reason-box {
  border-color: rgba(68, 159, 220, 0.24);
  background: linear-gradient(180deg, rgba(7, 56, 108, 0.24), rgba(4, 32, 67, 0.34));
  box-shadow: inset 0 1px 0 rgba(122, 220, 255, 0.06);
}

.inspection-plan-board__table .el-table__header-wrapper th {
  height: 38px;
  padding-top: 2px;
  padding-bottom: 2px;
}

.inspection-plan-board__table .el-table__header-wrapper th .cell,
.inspection-plan-board__table .el-table__body td .cell {
  text-align: center;
}

.inspection-plan-board__table .inspection-plan-board__operation-column .cell,
.inspection-plan-board__table .el-table__header-wrapper th:last-child .cell {
  padding-left: 4px;
  padding-right: 4px;
}

.inspection-plan-board__table .el-table__body td {
  padding-top: 8px;
  padding-bottom: 8px;
}

.inspection-plan-board__table .el-table__body tr {
  transition: transform 0.18s ease;
}

.inspection-plan-board__table .el-table__body tr:hover {
  transform: translateX(1px);
}

.inspection-plan-board__pagination-wrap .el-pagination {
  color: #d9f2ff;
  font-weight: 500;
}

.inspection-plan-board__pagination-wrap .el-pagination__total,
.inspection-plan-board__pagination-wrap .el-pagination__jump,
.inspection-plan-board__pagination-wrap .el-pagination__sizes {
  color: rgba(208, 236, 252, 0.84);
}

.inspection-plan-board__pagination-wrap .btn-prev,
.inspection-plan-board__pagination-wrap .btn-next,
.inspection-plan-board__pagination-wrap .el-pager li {
  min-width: 28px;
  height: 28px;
  line-height: 28px;
  border-radius: 4px;
  border: 1px solid rgba(62, 142, 203, 0.24);
  background: rgba(10, 61, 118, 0.92) !important;
  color: #d6f1ff !important;
}

.inspection-plan-board__pagination-wrap .btn-prev:hover,
.inspection-plan-board__pagination-wrap .btn-next:hover,
.inspection-plan-board__pagination-wrap .el-pager li:hover {
  border-color: rgba(92, 190, 245, 0.4);
  background: rgba(16, 83, 152, 0.96) !important;
  color: #f3fbff !important;
}

.inspection-plan-board__pagination-wrap .btn-prev:disabled,
.inspection-plan-board__pagination-wrap .btn-next:disabled,
.inspection-plan-board__pagination-wrap .btn-prev.disabled,
.inspection-plan-board__pagination-wrap .btn-next.disabled {
  background: rgba(8, 45, 87, 0.72) !important;
  color: rgba(150, 197, 229, 0.6) !important;
  border-color: rgba(49, 104, 150, 0.22);
}

.inspection-plan-board__pagination-wrap .el-pager li.active {
  background: linear-gradient(180deg, rgba(28, 145, 242, 0.96), rgba(18, 103, 190, 0.96));
  color: #ffffff;
}

.inspection-plan-board__pagination-wrap .el-pagination__sizes .el-input__inner,
.inspection-plan-board__pagination-wrap .el-pagination__editor.el-input .el-input__inner {
  height: 30px;
  border: 1px solid rgba(44, 127, 194, 0.46);
  border-radius: 4px;
  background: linear-gradient(180deg, rgba(4, 41, 82, 0.92), rgba(3, 30, 64, 0.96));
  color: #eefaff;
}

.inspection-plan-board__field--time .portal-control.el-date-editor,
.inspection-plan-board__field--time .portal-control.el-date-editor.el-input__inner {
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 10px 0 8px;
  border: 1px solid rgba(56, 137, 201, 0.42);
  border-radius: 4px;
  background: linear-gradient(180deg, rgba(7, 46, 91, 0.98), rgba(5, 34, 69, 0.98));
  box-shadow: inset 0 0 16px rgba(45, 163, 235, 0.05);
}

.inspection-plan-board__field--time .portal-control .el-range__icon {
  position: static;
  width: 18px;
  margin-right: 8px;
  color: #7fcbf6;
  line-height: 1;
}

.inspection-plan-board__field--time .portal-control .el-range-input {
  flex: 1 1 0;
  min-width: 0;
  height: 30px;
  background: transparent;
  color: #eefaff;
  text-align: center;
}

.inspection-plan-board__field--time .portal-control .el-range-separator {
  flex: 0 0 26px;
  width: 26px;
  color: rgba(152, 212, 245, 0.88);
  text-align: center;
}

.inspection-plan-board__field--time .portal-control .el-range__close-icon {
  position: static;
  margin-left: 8px;
  color: rgba(144, 197, 229, 0.82);
}

@media (max-width: 1500px) {
  .inspection-plan-board__filters {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 960px) {
  .inspection-plan-board__panel--query {
    padding: 18px 16px 16px;
  }

  .inspection-plan-board__filters {
    grid-template-columns: 1fr;
  }

  .inspection-plan-board__field {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .inspection-plan-board__field label,
  .inspection-plan-board__field--time label {
    flex: none;
  }

  .inspection-plan-board__toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .inspection-plan-board__toolbar-left,
  .inspection-plan-board__toolbar-right {
    justify-content: center;
    flex-wrap: wrap;
  }

  .inspection-plan-board__detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>





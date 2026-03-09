<template>
  <div class="portal-page-renderer">
    <div class="page-heading">
      <div>
        <span class="page-badge">{{ page.badge || '系统页面' }}</span>
        <h2>{{ page.title }}</h2>
        <p>{{ page.subtitle }}</p>
      </div>
    </div>

    <div v-if="page.metrics && page.metrics.length" class="metric-grid">
      <article v-for="metric in page.metrics" :key="metric.label" class="metric-card">
        <span class="metric-label">{{ metric.label }}</span>
        <div class="metric-value-row">
          <strong class="metric-value">{{ metric.value }}</strong>
          <span v-if="metric.unit" class="metric-unit">{{ metric.unit }}</span>
        </div>
      </article>
    </div>

    <template v-if="page.pageType === 'table'">
      <section class="content-panel filter-panel">
        <div class="filter-grid">
          <div v-for="filter in page.filters || []" :key="filter.field" class="filter-item">
            <label>{{ filter.label }}</label>
            <el-select
              v-if="filter.type === 'select'"
              v-model="formModel[filter.field]"
              class="filter-control"
              clearable
              :placeholder="filter.placeholder"
            >
              <el-option
                v-for="option in filter.options || []"
                :key="option"
                :label="option"
                :value="option"
              />
            </el-select>
            <el-date-picker
              v-else-if="filter.type === 'daterange'"
              v-model="formModel[filter.field]"
              class="filter-control"
              type="daterange"
              range-separator="-"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              value-format="yyyy-MM-dd"
            />
            <el-input
              v-else
              v-model.trim="formModel[filter.field]"
              class="filter-control"
              :placeholder="filter.placeholder"
            />
          </div>
        </div>

        <div class="toolbar-row">
          <div class="toolbar-actions">
            <button
              v-for="action in page.actions || []"
              :key="action.label"
              type="button"
              class="toolbar-btn toolbar-btn-primary"
              @click="handlePrimaryAction(action)"
            >
              {{ action.label }}
            </button>
          </div>
          <div class="toolbar-actions toolbar-actions-right">
            <button type="button" class="toolbar-btn toolbar-btn-primary is-search" @click="applyFilters">
              查询
            </button>
            <button type="button" class="toolbar-btn toolbar-btn-ghost" @click="resetFilters">
              重置
            </button>
          </div>
        </div>
      </section>

      <section class="content-panel table-panel">
        <el-table
          :data="filteredRows"
          class="portal-dark-table"
          style="width: 100%;"
          empty-text="暂无数据"
        >
          <el-table-column
            v-for="column in tableColumns"
            :key="column.prop"
            :prop="column.prop"
            :label="column.label"
            :width="column.width"
            :min-width="column.minWidth"
            show-overflow-tooltip
          />
          <el-table-column label="操作" :min-width="220">
            <template slot-scope="scope">
              <div class="table-actions">
                <button
                  v-for="action in scope.row.actions || [{ label: '查看', tone: 'blue' }]"
                  :key="action.label"
                  type="button"
                  class="row-action-btn"
                  :class="'tone-' + (action.tone || 'blue')"
                  @click="handleRowAction(action, scope.row)"
                >
                  {{ action.label }}
                </button>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </section>
    </template>

    <section v-else class="panel-grid">
      <article v-for="panel in page.panels || []" :key="panel.title" class="content-panel overview-panel">
        <header class="overview-panel-header">
          <div>
            <h3>{{ panel.title }}</h3>
            <p>{{ panel.subtitle }}</p>
          </div>
        </header>
        <div class="overview-items">
          <div v-for="item in panel.items || []" :key="item.label" class="overview-item">
            <div class="overview-item-main">
              <span class="overview-label">{{ item.label }}</span>
              <span class="overview-value" :class="'tone-text-' + (item.tone || 'info')">{{ item.value }}</span>
            </div>
            <p class="overview-hint">{{ item.hint }}</p>
          </div>
        </div>
      </article>
    </section>

    <el-dialog
      :visible.sync="detailVisible"
      width="640px"
      custom-class="portal-detail-dialog"
      :close-on-click-modal="false"
    >
      <div slot="title" class="detail-title">任务详情</div>
      <div class="detail-grid" v-if="detailRow">
        <div v-for="field in detailFields" :key="field.label" class="detail-item">
          <span class="detail-label">{{ field.label }}</span>
          <span class="detail-value">{{ field.value }}</span>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'PortalPageRenderer',
  props: {
    page: {
      type: Object,
      required: true
    },
    pageId: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      formModel: {},
      appliedModel: {},
      detailVisible: false,
      detailRow: null
    };
  },
  computed: {
    tableColumns() {
      return (this.page.table && this.page.table.columns) || [];
    },
    filteredRows() {
      const rows = (this.page.table && this.page.table.rows) || [];
      const filters = this.page.filters || [];

      return rows.filter((row) => {
        return filters.every((filter) => {
          const value = this.appliedModel[filter.field];
          if (filter.type === 'daterange') {
            if (!value || !value.length) {
              return true;
            }

            const source = String(row.inspectionTime || row[filter.field] || '');
            const dateOnly = source.slice(0, 10);
            return dateOnly >= value[0] && dateOnly <= value[1];
          }

          if (value === undefined || value === null || value === '') {
            return true;
          }

          const source = String(row[filter.field] || '').toLowerCase();
          const keyword = String(value).toLowerCase();

          if (filter.type === 'select') {
            return String(row[filter.field] || '') === String(value);
          }

          return source.indexOf(keyword) > -1;
        });
      });
    },
    detailFields() {
      if (!this.detailRow) {
        return [];
      }

      return this.tableColumns.map((column) => ({
        label: column.label,
        value: this.detailRow[column.prop] || '--'
      }));
    }
  },
  watch: {
    pageId: {
      immediate: true,
      handler() {
        this.initializeModels();
      }
    }
  },
  methods: {
    initializeModels() {
      const nextModel = {};

      (this.page.filters || []).forEach((filter) => {
        if (filter.type === 'daterange') {
          nextModel[filter.field] = Array.isArray(filter.value) ? filter.value.slice() : [];
          return;
        }

        nextModel[filter.field] = filter.value || '';
      });

      this.formModel = nextModel;
      this.appliedModel = JSON.parse(JSON.stringify(nextModel));
      this.detailVisible = false;
      this.detailRow = null;
    },
    applyFilters() {
      this.appliedModel = JSON.parse(JSON.stringify(this.formModel));
      this.$message.success('已根据筛选条件刷新列表');
    },
    resetFilters() {
      this.initializeModels();
      this.$message.info('已重置筛选条件');
    },
    handlePrimaryAction(action) {
      this.$message.success(action.label + '功能已预留，当前为纯前端演示');
    },
    handleRowAction(action, row) {
      if (action.label === '查看') {
        this.detailRow = row;
        this.detailVisible = true;
        return;
      }

      this.$message.success(action.label + '已触发，当前为前端演示流程');
    }
  }
};
</script>

<style>
.portal-page-renderer {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 0;
}

.page-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.page-badge {
  display: inline-flex;
  align-items: center;
  height: 34px;
  padding: 0 18px;
  border: 1px solid rgba(49, 163, 255, 0.4);
  border-radius: 10px;
  background: linear-gradient(180deg, rgba(17, 106, 186, 0.9), rgba(8, 54, 105, 0.92));
  color: #dff5ff;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 1px;
  box-shadow: inset 0 0 18px rgba(64, 190, 255, 0.16);
}

.page-heading h2 {
  margin: 14px 0 6px;
  color: #f1fbff;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: 1px;
}

.page-heading p {
  margin: 0;
  color: rgba(187, 227, 255, 0.72);
  font-size: 14px;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.metric-card,
.content-panel {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(38, 122, 196, 0.4);
  background: linear-gradient(180deg, rgba(4, 33, 72, 0.88), rgba(2, 23, 54, 0.92));
  box-shadow: inset 0 0 40px rgba(18, 114, 192, 0.08), 0 12px 30px rgba(0, 12, 32, 0.28);
}

.metric-card {
  min-height: 108px;
  padding: 18px 20px;
  border-radius: 16px;
}

.metric-card::after,
.content-panel::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(120deg, transparent, rgba(79, 208, 255, 0.06), transparent);
}

.metric-label {
  display: block;
  color: rgba(172, 223, 255, 0.68);
  font-size: 13px;
}

.metric-value-row {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  margin-top: 12px;
}

.metric-value {
  color: #f4fbff;
  font-size: 34px;
  line-height: 1;
}

.metric-unit {
  color: #7dc3ff;
  font-size: 14px;
  line-height: 1.4;
}

.filter-panel {
  padding: 22px;
  border-radius: 18px;
}

.filter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px 20px;
}

.filter-item label {
  display: block;
  margin-bottom: 10px;
  color: #d1efff;
  font-size: 15px;
  font-weight: 600;
}

.filter-control {
  width: 100%;
}

.toolbar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 20px;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.toolbar-actions-right {
  margin-left: auto;
}

.toolbar-btn {
  min-width: 92px;
  height: 38px;
  padding: 0 20px;
  border: none;
  border-radius: 8px;
  color: #ebfbff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.toolbar-btn:hover,
.row-action-btn:hover {
  transform: translateY(-1px);
}

.toolbar-btn-primary {
  background: linear-gradient(180deg, #1796f5, #1169ca);
  box-shadow: 0 8px 18px rgba(16, 100, 201, 0.28);
}

.toolbar-btn-ghost {
  background: linear-gradient(180deg, rgba(91, 146, 179, 0.86), rgba(66, 102, 126, 0.86));
}

.table-panel {
  display: flex;
  flex: 1;
  min-height: 420px;
  padding: 18px;
  border-radius: 18px;
}

.portal-dark-table,
.portal-dark-table::before {
  background: transparent;
}

.portal-dark-table .el-table__header-wrapper th {
  background: linear-gradient(180deg, rgba(9, 98, 170, 0.94), rgba(7, 78, 146, 0.94));
  color: #63dcff;
  border-bottom: 1px solid rgba(71, 161, 222, 0.42);
  font-size: 15px;
}

.portal-dark-table .el-table__body tr {
  background: rgba(4, 44, 93, 0.72);
}

.portal-dark-table .el-table__body tr:hover > td {
  background: rgba(13, 88, 159, 0.54);
}

.portal-dark-table td,
.portal-dark-table th.is-leaf {
  border-bottom: 1px solid rgba(64, 132, 183, 0.28);
}

.portal-dark-table .el-table__body td {
  color: #e8f7ff;
  background: transparent;
  font-size: 14px;
}

.table-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.row-action-btn {
  min-width: 62px;
  height: 30px;
  padding: 0 12px;
  border: none;
  border-radius: 6px;
  color: #effdff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.tone-blue {
  background: linear-gradient(180deg, #1ea1ff, #1277d9);
}

.tone-green {
  background: linear-gradient(180deg, #7fb845, #5e8f27);
}

.tone-gold {
  background: linear-gradient(180deg, #c79f28, #967516);
}

.panel-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 18px;
}

.overview-panel {
  padding: 20px;
  border-radius: 18px;
}

.overview-panel-header h3 {
  margin: 0;
  color: #eff9ff;
  font-size: 20px;
}

.overview-panel-header p {
  margin: 8px 0 0;
  color: rgba(173, 218, 250, 0.72);
  font-size: 13px;
}

.overview-items {
  margin-top: 18px;
  display: grid;
  gap: 14px;
}

.overview-item {
  padding: 16px;
  border: 1px solid rgba(57, 146, 214, 0.2);
  border-radius: 14px;
  background: rgba(4, 38, 82, 0.56);
}

.overview-item-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.overview-label {
  color: #f3fbff;
  font-size: 15px;
  font-weight: 600;
}

.overview-value {
  font-size: 14px;
  font-weight: 700;
}

.overview-hint {
  margin: 10px 0 0;
  color: rgba(177, 216, 246, 0.7);
  font-size: 13px;
  line-height: 1.7;
}

.tone-text-primary {
  color: #49c4ff;
}

.tone-text-info {
  color: #8dd8ff;
}

.tone-text-warning {
  color: #ffcb68;
}

.tone-text-success {
  color: #97de7a;
}

.detail-title {
  color: #eef9ff;
  font-size: 18px;
  font-weight: 600;
}

.portal-detail-dialog {
  border: 1px solid rgba(41, 132, 204, 0.45);
  border-radius: 18px;
  background: linear-gradient(180deg, #08254d, #061a38);
}

.portal-detail-dialog .el-dialog__header,
.portal-detail-dialog .el-dialog__body {
  padding-left: 24px;
  padding-right: 24px;
}

.portal-detail-dialog .el-dialog__close {
  color: #cfefff;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.detail-item {
  padding: 14px 16px;
  border: 1px solid rgba(55, 136, 199, 0.26);
  border-radius: 12px;
  background: rgba(8, 40, 84, 0.62);
}

.detail-label {
  display: block;
  color: rgba(177, 216, 246, 0.7);
  font-size: 13px;
}

.detail-value {
  display: block;
  margin-top: 8px;
  color: #eff9ff;
  font-size: 15px;
  font-weight: 600;
}

.portal-page-renderer .el-input__inner,
.portal-page-renderer .el-range-input,
.portal-page-renderer .el-range-editor.el-input__inner,
.portal-page-renderer .el-select .el-input__inner {
  height: 44px;
  border: 1px solid rgba(39, 123, 192, 0.42);
  border-radius: 10px;
  background: rgba(2, 28, 64, 0.88);
  color: #eefaff;
}

.portal-page-renderer .el-input__inner::placeholder {
  color: rgba(160, 201, 228, 0.5);
}

.portal-page-renderer .el-date-editor .el-range-separator,
.portal-page-renderer .el-date-editor .el-range__icon,
.portal-page-renderer .el-select .el-input .el-select__caret,
.portal-page-renderer .el-input__icon {
  color: #7cbef1;
}

.portal-page-renderer .el-table__empty-text {
  color: rgba(197, 229, 250, 0.76);
}

@media (max-width: 992px) {
  .toolbar-row {
    flex-direction: column;
    align-items: stretch;
  }

  .toolbar-actions-right {
    margin-left: 0;
    justify-content: flex-end;
  }

  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>




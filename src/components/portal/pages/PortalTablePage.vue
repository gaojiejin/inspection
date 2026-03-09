<template>
  <div class="portal-page">
    <portal-page-header :badge="badge" :title="title" :subtitle="subtitle">
      <template #actions>
        <button
          v-for="action in primaryActions"
          :key="action.label"
          type="button"
          class="portal-btn"
          :class="buttonClass(action.type)"
          @click="handlePrimaryAction(action)"
        >
          {{ action.label }}
        </button>
      </template>
    </portal-page-header>

    <portal-metric-grid v-if="metrics.length" :items="metrics" />

    <portal-panel title="筛选条件" subtitle="按录屏中的交互习惯保留查询区与快捷操作">
      <div class="portal-form-grid">
        <div v-for="filter in filters" :key="filter.key" class="portal-form-item">
          <label>{{ filter.label }}</label>
          <el-select
            v-if="filter.type === 'select'"
            v-model="filterModel[filter.key]"
            clearable
            :placeholder="filter.placeholder"
          >
            <el-option
              v-for="option in filter.options || []"
              :key="String(option.value || option)"
              :label="option.label || option"
              :value="option.value || option"
            />
          </el-select>
          <el-date-picker
            v-else-if="filter.type === 'daterange'"
            v-model="filterModel[filter.key]"
            type="daterange"
            range-separator="-"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            value-format="yyyy-MM-dd"
          />
          <el-input
            v-else
            v-model.trim="filterModel[filter.key]"
            :placeholder="filter.placeholder"
          />
        </div>
      </div>

      <div class="portal-toolbar portal-toolbar--between" style="margin-top: 18px;">
        <div class="portal-page__actions">
          <button
            v-for="action in secondaryActions"
            :key="action.label"
            type="button"
            class="portal-btn"
            :class="buttonClass(action.type)"
            @click="handlePrimaryAction(action)"
          >
            {{ action.label }}
          </button>
        </div>
        <div class="portal-page__actions">
          <button type="button" class="portal-btn portal-btn--primary" @click="applyFilters">查询</button>
          <button type="button" class="portal-btn portal-btn--ghost" @click="resetFilters">重置</button>
        </div>
      </div>
    </portal-panel>

    <portal-panel :title="tableTitle" :subtitle="tableSubtitle">
      <slot name="table-before" />
      <el-table :data="filteredRows" class="portal-dark-table" style="width: 100%;" empty-text="暂无数据">
        <el-table-column v-if="showIndex" type="index" label="序号" width="64" />
        <el-table-column
          v-for="column in columns"
          :key="column.prop"
          :prop="column.prop"
          :label="column.label"
          :width="column.width"
          :min-width="column.minWidth"
          show-overflow-tooltip
        >
          <template slot-scope="scope">
            <portal-status-tag
              v-if="column.type === 'status'"
              :text="scope.row[column.prop]"
              :type="statusTone(scope.row[column.prop], column)"
            />
            <span v-else>{{ scope.row[column.prop] }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="showActions" label="操作" :min-width="actionWidth">
          <template slot-scope="scope">
            <div class="portal-action-group">
              <button
                v-for="action in scope.row.actions || defaultRowActions"
                :key="action.label"
                type="button"
                class="portal-action-btn"
                :class="'portal-action-btn--' + (action.type || 'blue')"
                @click="handleRowAction(action, scope.row)"
              >
                {{ action.label }}
              </button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <slot name="table-after" />
    </portal-panel>

    <div v-if="insights.length" class="portal-grid-3">
      <portal-panel
        v-for="panel in insights"
        :key="panel.title"
        :title="panel.title"
        :subtitle="panel.subtitle"
      >
        <div class="portal-info-list">
          <article v-for="item in panel.items" :key="item.label" class="portal-info-item">
            <div class="portal-info-item__head">
              <span class="portal-info-item__label">{{ item.label }}</span>
              <span class="portal-info-item__value">{{ item.value }}</span>
            </div>
            <p v-if="item.text" class="portal-info-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>
    </div>

    <el-dialog
      :title="detailTitle"
      :visible.sync="detailVisible"
      width="760px"
      :close-on-click-modal="false"
      custom-class="portal-dialog"
    >
      <div class="portal-grid-2">
        <article v-for="field in detailFields" :key="field.label" class="portal-data-card">
          <div class="portal-data-card__head">
            <span class="portal-data-card__label">{{ field.label }}</span>
            <span class="portal-data-card__value">{{ field.value }}</span>
          </div>
        </article>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import PortalMetricGrid from '../common/PortalMetricGrid.vue';
import PortalPageHeader from '../common/PortalPageHeader.vue';
import PortalPanel from '../common/PortalPanel.vue';
import PortalStatusTag from '../common/PortalStatusTag.vue';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export default {
  name: 'PortalTablePage',
  components: {
    PortalMetricGrid,
    PortalPageHeader,
    PortalPanel,
    PortalStatusTag
  },
  props: {
    badge: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    },
    subtitle: {
      type: String,
      default: ''
    },
    metrics: {
      type: Array,
      default: () => []
    },
    filters: {
      type: Array,
      default: () => []
    },
    primaryActions: {
      type: Array,
      default: () => []
    },
    secondaryActions: {
      type: Array,
      default: () => []
    },
    tableTitle: {
      type: String,
      default: '列表数据'
    },
    tableSubtitle: {
      type: String,
      default: '按录屏中的表格风格还原'
    },
    columns: {
      type: Array,
      default: () => []
    },
    rows: {
      type: Array,
      default: () => []
    },
    insights: {
      type: Array,
      default: () => []
    },
    detailTitle: {
      type: String,
      default: '详情信息'
    },
    showIndex: {
      type: Boolean,
      default: true
    },
    showActions: {
      type: Boolean,
      default: true
    },
    actionWidth: {
      type: Number,
      default: 240
    },
    defaultRowActions: {
      type: Array,
      default: () => ([{ label: '查看', type: 'blue' }])
    }
  },
  data() {
    return {
      filterModel: {},
      appliedModel: {},
      detailVisible: false,
      currentRow: null
    };
  },
  computed: {
    filteredRows() {
      return this.rows.filter((row) => {
        return this.filters.every((filter) => {
          const value = this.appliedModel[filter.key];
          if (value === undefined || value === null || value === '') {
            return true;
          }

          if (filter.type === 'daterange') {
            if (!Array.isArray(value) || value.length !== 2) {
              return true;
            }
            const source = String(row[filter.key] || row.time || row.date || '');
            const dateText = source.slice(0, 10);
            return dateText >= value[0] && dateText <= value[1];
          }

          if (filter.type === 'select') {
            return String(row[filter.key] || '') === String(value);
          }

          return String(row[filter.key] || '').toLowerCase().includes(String(value).toLowerCase());
        });
      });
    },
    detailFields() {
      if (!this.currentRow) {
        return [];
      }

      return this.columns.map((column) => ({
        label: column.label,
        value: this.currentRow[column.prop] || '--'
      }));
    }
  },
  created() {
    this.initializeFilters();
  },
  methods: {
    initializeFilters() {
      const model = {};
      this.filters.forEach((filter) => {
        model[filter.key] = filter.type === 'daterange' ? clone(filter.value || []) : filter.value || '';
      });
      this.filterModel = model;
      this.appliedModel = clone(model);
    },
    applyFilters() {
      this.appliedModel = clone(this.filterModel);
      this.$message.success('已刷新列表内容');
    },
    resetFilters() {
      this.initializeFilters();
      this.$message.info('已重置筛选条件');
    },
    buttonClass(type) {
      const map = {
        primary: 'portal-btn--primary',
        ghost: 'portal-btn--ghost',
        warn: 'portal-btn--warn',
        success: 'portal-btn--success',
        flat: 'portal-btn--flat'
      };
      return map[type] || 'portal-btn--primary';
    },
    statusTone(value, column) {
      if (column.statusMap && column.statusMap[value]) {
        return column.statusMap[value];
      }

      const text = String(value || '');
      if (text.includes('完成') || text.includes('正常') || text.includes('启用') || text.includes('在线')) {
        return 'success';
      }
      if (text.includes('告警') || text.includes('超时') || text.includes('停用') || text.includes('离线')) {
        return 'danger';
      }
      if (text.includes('处理中') || text.includes('待处理') || text.includes('待执行')) {
        return 'warning';
      }
      return 'info';
    },
    handlePrimaryAction(action) {
      this.$emit('action', action);
      if (action.silent) {
        return;
      }
      this.$message.success(`${action.label} 操作已触发`);
    },
    handleRowAction(action, row) {
      this.$emit('row-action', { action, row });
      if (action.label === '查看') {
        this.currentRow = row;
        this.detailVisible = true;
        return;
      }
      this.$message.success(`${action.label}：${row[this.columns[0] && this.columns[0].prop] || row.name || row.id || ''}`);
    }
  }
};
</script>

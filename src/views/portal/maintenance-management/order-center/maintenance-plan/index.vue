<template>
  <portal-table-page
    :badge="page.badge"
    :title="page.title"
    :subtitle="page.subtitle"
    :metrics="page.metrics"
    :filters="page.filters"
    :primary-actions="page.primaryActions || []"
    :secondary-actions="page.secondaryActions || []"
    :table-title="page.tableTitle"
    :table-subtitle="page.tableSubtitle"
    :columns="page.columns"
    :rows="page.rows"
    :insights="page.insights || []"
    :detail-title="page.detailTitle"
    :action-width="page.actionWidth || 240"
  />
</template>

<script>
import PortalTablePage from '@/components/portal/pages/PortalTablePage.vue';
const page = {
  "badge": "运维管理",
  "title": "检修计划",
  "subtitle": "以设备检修窗口、停电申请和资源协调为核心还原计划页。",
  "metrics": [
    {
      "label": "本月计划",
      "value": "16",
      "unit": "项",
      "meta": "已执行 9 项"
    },
    {
      "label": "待审批",
      "value": "3",
      "unit": "项",
      "meta": "涉及停电申请"
    },
    {
      "label": "资源冲突",
      "value": "2",
      "unit": "项",
      "meta": "需调整窗口"
    },
    {
      "label": "计划完成率",
      "value": "78",
      "unit": "%",
      "meta": "月度累计"
    }
  ],
  "filters": [
    {
      "key": "station",
      "label": "场站",
      "type": "select",
      "options": [
        "青海区域公司",
        "德令哈升压站",
        "格尔木储能站"
      ]
    },
    {
      "key": "planCode",
      "label": "计划编号",
      "placeholder": "请输入计划编号"
    },
    {
      "key": "major",
      "label": "专业类别",
      "type": "select",
      "options": [
        "电气一次",
        "电气二次",
        "消防",
        "储能系统"
      ]
    },
    {
      "key": "status",
      "label": "状态",
      "type": "select",
      "options": [
        "待审批",
        "已发布",
        "执行中",
        "已完成"
      ]
    }
  ],
  "primaryActions": [
    {
      "label": "新增检修计划",
      "type": "primary"
    }
  ],
  "tableTitle": "检修计划列表",
  "tableSubtitle": "保留窗口、专业和负责人信息。",
  "columns": [
    {
      "prop": "planCode",
      "label": "计划编号",
      "minWidth": 170
    },
    {
      "prop": "planName",
      "label": "计划名称",
      "minWidth": 180
    },
    {
      "prop": "station",
      "label": "场站",
      "minWidth": 140
    },
    {
      "prop": "major",
      "label": "专业",
      "minWidth": 120
    },
    {
      "prop": "window",
      "label": "检修窗口",
      "minWidth": 180
    },
    {
      "prop": "leader",
      "label": "负责人",
      "minWidth": 100
    },
    {
      "prop": "status",
      "label": "状态",
      "minWidth": 100,
      "type": "status"
    }
  ],
  "rows": [
    {
      "planCode": "MP-251105-001",
      "planName": "主变套管红外复测",
      "station": "格尔木储能站",
      "major": "电气一次",
      "window": "2025-11-06 09:00 - 12:00",
      "leader": "刘雪",
      "status": "待审批"
    },
    {
      "planCode": "MP-251105-002",
      "planName": "储能仓消防联动校验",
      "station": "青海区域公司",
      "major": "消防",
      "window": "2025-11-06 14:00 - 16:30",
      "leader": "陈超",
      "status": "已发布"
    },
    {
      "planCode": "MP-251104-003",
      "planName": "开关柜二次回路检查",
      "station": "德令哈升压站",
      "major": "电气二次",
      "window": "2025-11-05 13:00 - 17:00",
      "leader": "韩江",
      "status": "执行中"
    }
  ],
  "insights": [
    {
      "title": "窗口协调",
      "subtitle": "计划资源冲突",
      "items": [
        {
          "label": "停电申请",
          "value": "2 项",
          "text": "已进入审批流。"
        },
        {
          "label": "班组冲突",
          "value": "1 项",
          "text": "建议调整到周五窗口。"
        }
      ]
    },
    {
      "title": "专业分布",
      "subtitle": "本月重点检修",
      "items": [
        {
          "label": "储能系统",
          "value": "5 项",
          "text": "为本月重点保障对象。"
        },
        {
          "label": "消防联动",
          "value": "3 项",
          "text": "配合年度专项检查。"
        }
      ]
    },
    {
      "title": "计划提示",
      "subtitle": "执行前校验",
      "items": [
        {
          "label": "备件齐套",
          "value": "91%",
          "text": "个别项目待仓库补货。"
        },
        {
          "label": "作业票准备",
          "value": "已完成",
          "text": "全部检修票据已生成。"
        }
      ]
    }
  ],
  "detailTitle": "检修计划详情"
};
export default {
  name: 'MaintenanceManagementOrderCenterMaintenancePlanPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

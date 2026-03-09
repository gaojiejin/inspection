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
  "title": "运维工单",
  "subtitle": "基于录屏中“告警转工单、巡视转工单”的闭环逻辑还原。",
  "metrics": [
    {
      "label": "待处理工单",
      "value": "12",
      "unit": "张",
      "meta": "紧急 3 张"
    },
    {
      "label": "处理中",
      "value": "8",
      "unit": "张",
      "meta": "现场作业 5 张"
    },
    {
      "label": "已闭环",
      "value": "36",
      "unit": "张",
      "meta": "本周累计"
    },
    {
      "label": "平均闭环",
      "value": "5.6",
      "unit": "小时",
      "meta": "较上周下降 0.8h"
    }
  ],
  "filters": [
    {
      "key": "orderType",
      "label": "工单类型",
      "type": "select",
      "options": [
        "巡视缺陷",
        "告警处置",
        "计划检修",
        "应急抢修"
      ]
    },
    {
      "key": "orderCode",
      "label": "工单编号",
      "placeholder": "请输入工单编号"
    },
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
      "key": "status",
      "label": "状态",
      "type": "select",
      "options": [
        "待受理",
        "处理中",
        "待验收",
        "已闭环"
      ]
    }
  ],
  "primaryActions": [
    {
      "label": "新建工单",
      "type": "primary"
    }
  ],
  "secondaryActions": [
    {
      "label": "批量派单",
      "type": "success"
    }
  ],
  "tableTitle": "工单列表",
  "tableSubtitle": "支持派单、流转和验收。",
  "columns": [
    {
      "prop": "orderCode",
      "label": "工单编号",
      "minWidth": 170
    },
    {
      "prop": "orderType",
      "label": "工单类型",
      "minWidth": 130
    },
    {
      "prop": "station",
      "label": "场站",
      "minWidth": 140
    },
    {
      "prop": "deviceName",
      "label": "设备/区域",
      "minWidth": 160
    },
    {
      "prop": "owner",
      "label": "负责人",
      "minWidth": 100
    },
    {
      "prop": "deadline",
      "label": "处理时限",
      "minWidth": 150
    },
    {
      "prop": "priority",
      "label": "优先级",
      "minWidth": 100,
      "type": "status",
      "statusMap": {
        "紧急": "danger",
        "高": "warning",
        "中": "info",
        "低": "success"
      }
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
      "orderCode": "WO-251105-001",
      "orderType": "巡视缺陷",
      "station": "格尔木储能站",
      "deviceName": "主变 T1 套管",
      "owner": "刘雪",
      "deadline": "2025-11-05 18:00",
      "priority": "紧急",
      "status": "处理中",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "派单",
          "type": "gold"
        }
      ]
    },
    {
      "orderCode": "WO-251105-003",
      "orderType": "告警处置",
      "station": "青海区域公司",
      "deviceName": "INV-09",
      "owner": "韩江",
      "deadline": "2025-11-05 17:30",
      "priority": "高",
      "status": "待受理"
    },
    {
      "orderCode": "WO-251104-006",
      "orderType": "计划检修",
      "station": "德令哈升压站",
      "deviceName": "开关柜 A3",
      "owner": "陈超",
      "deadline": "2025-11-06 12:00",
      "priority": "中",
      "status": "待验收"
    }
  ],
  "insights": [
    {
      "title": "流转效率",
      "subtitle": "工单处理链路",
      "items": [
        {
          "label": "平均接单",
          "value": "8 分钟",
          "text": "系统支持告警自动派单。"
        },
        {
          "label": "一次修复率",
          "value": "86%",
          "text": "高于月目标值。"
        }
      ]
    },
    {
      "title": "班组负荷",
      "subtitle": "资源占用情况",
      "items": [
        {
          "label": "高负荷班组",
          "value": "夜巡班",
          "text": "当前承担 3 张紧急工单。"
        },
        {
          "label": "备件占用",
          "value": "7 项",
          "text": "与备件仓库库存实时联动。"
        }
      ]
    },
    {
      "title": "风险提醒",
      "subtitle": "超时与复发",
      "items": [
        {
          "label": "超时风险",
          "value": "2 张",
          "text": "主变套管与储能仓工单需重点跟进。"
        },
        {
          "label": "复发缺陷",
          "value": "1 项",
          "text": "门禁故障一周内重复发生。"
        }
      ]
    }
  ],
  "detailTitle": "工单详情"
};
export default {
  name: 'MaintenanceManagementOrderCenterWorkOrdersPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

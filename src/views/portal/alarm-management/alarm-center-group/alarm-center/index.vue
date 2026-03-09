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
  "badge": "告警管理",
  "title": "当前告警",
  "subtitle": "对齐录屏中的告警中心视图，按级别、设备和处理状态集中展示。",
  "metrics": [
    {
      "label": "当前告警",
      "value": "18",
      "unit": "条",
      "meta": "紧急 2 条"
    },
    {
      "label": "待确认",
      "value": "5",
      "unit": "条",
      "meta": "需 30 分钟内响应"
    },
    {
      "label": "处理中",
      "value": "7",
      "unit": "条",
      "meta": "已派发责任人"
    },
    {
      "label": "平均响应",
      "value": "11",
      "unit": "分钟",
      "meta": "较昨日缩短 2 分钟"
    }
  ],
  "filters": [
    {
      "key": "station",
      "label": "所属场站",
      "type": "select",
      "options": [
        "青海区域公司",
        "德令哈升压站",
        "格尔木储能站"
      ]
    },
    {
      "key": "alarmCode",
      "label": "告警编号",
      "placeholder": "请输入告警编号"
    },
    {
      "key": "level",
      "label": "告警级别",
      "type": "select",
      "options": [
        "紧急",
        "严重",
        "一般",
        "提示"
      ]
    },
    {
      "key": "status",
      "label": "处理状态",
      "type": "select",
      "options": [
        "待确认",
        "处理中",
        "已闭环"
      ]
    }
  ],
  "secondaryActions": [
    {
      "label": "批量确认",
      "type": "warn"
    }
  ],
  "tableTitle": "告警列表",
  "tableSubtitle": "关联巡视、识别和运维工单。",
  "columns": [
    {
      "prop": "alarmCode",
      "label": "告警编号",
      "minWidth": 160
    },
    {
      "prop": "alarmName",
      "label": "告警名称",
      "minWidth": 180
    },
    {
      "prop": "station",
      "label": "场站",
      "minWidth": 140
    },
    {
      "prop": "deviceName",
      "label": "设备名称",
      "minWidth": 130
    },
    {
      "prop": "level",
      "label": "级别",
      "minWidth": 100,
      "type": "status",
      "statusMap": {
        "紧急": "danger",
        "严重": "warning",
        "一般": "info",
        "提示": "info"
      }
    },
    {
      "prop": "time",
      "label": "告警时间",
      "minWidth": 150
    },
    {
      "prop": "status",
      "label": "处理状态",
      "minWidth": 100,
      "type": "status"
    }
  ],
  "rows": [
    {
      "alarmCode": "ALM-251105-001",
      "alarmName": "主变套管温升超阈",
      "station": "格尔木储能站",
      "deviceName": "主变 T1",
      "level": "紧急",
      "time": "2025-11-05 09:48",
      "status": "处理中",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "转工单",
          "type": "gold"
        }
      ]
    },
    {
      "alarmCode": "ALM-251105-004",
      "alarmName": "逆变器箱体遮挡告警",
      "station": "青海区域公司",
      "deviceName": "INV-09",
      "level": "一般",
      "time": "2025-11-05 10:13",
      "status": "待确认"
    },
    {
      "alarmCode": "ALM-251105-008",
      "alarmName": "储能仓烟感波动",
      "station": "格尔木储能站",
      "deviceName": "ESS-B",
      "level": "严重",
      "time": "2025-11-05 11:05",
      "status": "处理中"
    },
    {
      "alarmCode": "ALM-251105-010",
      "alarmName": "围栏门禁未闭合",
      "station": "德令哈升压站",
      "deviceName": "Gate-02",
      "level": "提示",
      "time": "2025-11-05 11:28",
      "status": "已闭环"
    }
  ],
  "insights": [
    {
      "title": "来源分布",
      "subtitle": "告警触发模块",
      "items": [
        {
          "label": "巡视识别",
          "value": "9 条",
          "text": "图像识别与热视频联合触发。"
        },
        {
          "label": "设备上报",
          "value": "6 条",
          "text": "来自主变、逆变器与储能仓传感器。"
        }
      ]
    },
    {
      "title": "闭环跟踪",
      "subtitle": "处理节奏",
      "items": [
        {
          "label": "超时风险",
          "value": "2 条",
          "text": "已自动提醒责任班组。"
        },
        {
          "label": "工单联动",
          "value": "5 条",
          "text": "告警自动生成运维工单。"
        }
      ]
    },
    {
      "title": "夜间趋势",
      "subtitle": "重点观察时段",
      "items": [
        {
          "label": "高峰时段",
          "value": "20:00-22:00",
          "text": "主要来自夜巡与储能仓巡视。"
        },
        {
          "label": "误报率",
          "value": "低",
          "text": "规则策略已优化。"
        }
      ]
    }
  ],
  "detailTitle": "告警详情"
};
export default {
  name: 'AlarmManagementAlarmCenterGroupAlarmCenterPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

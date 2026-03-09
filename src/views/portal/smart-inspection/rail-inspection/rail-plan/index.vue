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
  "badge": "轨道机器人巡视",
  "title": "巡视计划",
  "subtitle": "针对固定轨道和库内巡检路径，还原录屏里的设备通道监测风格。",
  "metrics": [
    {
      "label": "轨道计划",
      "value": "9",
      "unit": "个",
      "meta": "覆盖 3 条轨道线"
    },
    {
      "label": "可用机器人",
      "value": "4",
      "unit": "台",
      "meta": "全部在线"
    },
    {
      "label": "预设点位",
      "value": "126",
      "unit": "个",
      "meta": "支持定点采图"
    },
    {
      "label": "自动回仓",
      "value": "100",
      "unit": "%",
      "meta": "连续 7 天稳定"
    }
  ],
  "filters": [
    {
      "key": "station",
      "label": "场站",
      "type": "select",
      "options": [
        "青海区域公司",
        "共和光伏一站"
      ]
    },
    {
      "key": "planName",
      "label": "计划名称",
      "placeholder": "请输入计划名称"
    },
    {
      "key": "lineName",
      "label": "轨道线",
      "type": "select",
      "options": [
        "轨道 1 号线",
        "轨道 2 号线",
        "储能线"
      ]
    },
    {
      "key": "status",
      "label": "状态",
      "type": "select",
      "options": [
        "待审批",
        "已发布",
        "执行中"
      ]
    }
  ],
  "primaryActions": [
    {
      "label": "新增计划",
      "type": "primary"
    }
  ],
  "tableTitle": "轨道巡视计划",
  "tableSubtitle": "保留点位、路线与回仓策略信息。",
  "columns": [
    {
      "prop": "planCode",
      "label": "计划编号",
      "minWidth": 150
    },
    {
      "prop": "planName",
      "label": "计划名称",
      "minWidth": 160
    },
    {
      "prop": "station",
      "label": "场站",
      "minWidth": 140
    },
    {
      "prop": "lineName",
      "label": "轨道线",
      "minWidth": 120
    },
    {
      "prop": "pointCount",
      "label": "点位数",
      "minWidth": 90
    },
    {
      "prop": "cycle",
      "label": "周期",
      "minWidth": 100
    },
    {
      "prop": "nextTime",
      "label": "下次执行",
      "minWidth": 150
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
      "planCode": "RAIL-PL-251105-01",
      "planName": "电缆层温升巡视",
      "station": "青海区域公司",
      "lineName": "轨道 1 号线",
      "pointCount": "32",
      "cycle": "日计划",
      "nextTime": "2025-11-06 08:00",
      "status": "已发布"
    },
    {
      "planCode": "RAIL-PL-251105-02",
      "planName": "逆变器室定点采图",
      "station": "共和光伏一站",
      "lineName": "轨道 2 号线",
      "pointCount": "28",
      "cycle": "周计划",
      "nextTime": "2025-11-06 14:00",
      "status": "待审批"
    },
    {
      "planCode": "RAIL-PL-251104-03",
      "planName": "储能走廊巡检",
      "station": "青海区域公司",
      "lineName": "储能线",
      "pointCount": "21",
      "cycle": "日计划",
      "nextTime": "2025-11-05 21:30",
      "status": "执行中"
    }
  ],
  "insights": [
    {
      "title": "轨道资源",
      "subtitle": "路线维护情况",
      "items": [
        {
          "label": "已标定点位",
          "value": "126 个",
          "text": "全部支持可见光与红外双采图。"
        },
        {
          "label": "待校准点位",
          "value": "4 个",
          "text": "集中在储能走廊弯折区域。"
        }
      ]
    },
    {
      "title": "执行约束",
      "subtitle": "计划下发规则",
      "items": [
        {
          "label": "充电阈值",
          "value": "35%",
          "text": "低于阈值不允许新建执行任务。"
        },
        {
          "label": "回仓策略",
          "value": "优先就近",
          "text": "异常时自动切换最近安全点位。"
        }
      ]
    },
    {
      "title": "环境提示",
      "subtitle": "影响计划编排因子",
      "items": [
        {
          "label": "通道占用",
          "value": "低",
          "text": "近 24 小时未发生人工阻挡。"
        },
        {
          "label": "照度条件",
          "value": "良好",
          "text": "夜间补光设备状态正常。"
        }
      ]
    }
  ],
  "detailTitle": "轨道巡视计划详情"
};
export default {
  name: 'SmartInspectionRailInspectionRailPlanPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

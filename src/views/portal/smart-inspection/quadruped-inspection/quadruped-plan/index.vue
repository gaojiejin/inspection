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
  "badge": "四足机器狗巡视",
  "title": "巡视计划",
  "subtitle": "突出站内复杂通道、夜巡和红外复核等地面巡视能力。",
  "metrics": [
    {
      "label": "生效计划",
      "value": "11",
      "unit": "个",
      "meta": "夜巡占比 36%"
    },
    {
      "label": "在线机器狗",
      "value": "5",
      "unit": "台",
      "meta": "2 台支持热成像"
    },
    {
      "label": "楼宇覆盖率",
      "value": "88",
      "unit": "%",
      "meta": "室内外联动路线"
    },
    {
      "label": "补录任务",
      "value": "3",
      "unit": "个",
      "meta": "待加挂点位"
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
      "key": "planName",
      "label": "计划名称",
      "placeholder": "请输入计划名称"
    },
    {
      "key": "routeType",
      "label": "路线类型",
      "type": "select",
      "options": [
        "室外通道",
        "主控楼",
        "储能仓",
        "夜巡路线"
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
  "tableTitle": "机器狗巡视计划",
  "tableSubtitle": "覆盖站内室外通道、设备间和主控区域。",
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
      "minWidth": 150
    },
    {
      "prop": "routeType",
      "label": "路线类型",
      "minWidth": 120
    },
    {
      "prop": "cycle",
      "label": "周期",
      "minWidth": 100
    },
    {
      "prop": "robot",
      "label": "执行机器人",
      "minWidth": 120
    },
    {
      "prop": "nextTime",
      "label": "下次执行",
      "minWidth": 150
    },
    {
      "prop": "status",
      "label": "状态",
      "minWidth": 110,
      "type": "status"
    }
  ],
  "rows": [
    {
      "planCode": "DOG-PL-251105-01",
      "planName": "升压站夜巡计划",
      "station": "德令哈升压站",
      "routeType": "夜巡路线",
      "cycle": "日计划",
      "robot": "SP-DOG-03",
      "nextTime": "2025-11-05 20:30",
      "status": "已发布"
    },
    {
      "planCode": "DOG-PL-251105-02",
      "planName": "储能仓温升复核",
      "station": "格尔木储能站",
      "routeType": "储能仓",
      "cycle": "周计划",
      "robot": "SP-DOG-02",
      "nextTime": "2025-11-06 09:00",
      "status": "待审批"
    },
    {
      "planCode": "DOG-PL-251104-03",
      "planName": "主控楼巡检",
      "station": "青海区域公司",
      "routeType": "主控楼",
      "cycle": "日计划",
      "robot": "SP-DOG-01",
      "nextTime": "2025-11-06 15:20",
      "status": "执行中"
    }
  ],
  "insights": [
    {
      "title": "能力配置",
      "subtitle": "机器人挂载资源",
      "items": [
        {
          "label": "双光云台",
          "value": "4 套",
          "text": "可同步输出可见光与热成像。"
        },
        {
          "label": "气体检测",
          "value": "2 套",
          "text": "用于封闭储能仓环境安全巡检。"
        }
      ]
    },
    {
      "title": "路线维护",
      "subtitle": "通行条件校验",
      "items": [
        {
          "label": "坡道禁行",
          "value": "1 处",
          "text": "受积水影响，夜巡路线自动绕行。"
        },
        {
          "label": "门禁联动",
          "value": "6 点位",
          "text": "支持自主开门与视频联控。"
        }
      ]
    },
    {
      "title": "风险提示",
      "subtitle": "执行前检查",
      "items": [
        {
          "label": "低电量预警",
          "value": "1 台",
          "text": "SP-DOG-05 建议补电后执行。"
        },
        {
          "label": "通信盲区",
          "value": "已校正",
          "text": "新增中继后覆盖率提升到 96%。"
        }
      ]
    }
  ],
  "detailTitle": "机器狗巡视计划详情"
};
export default {
  name: 'SmartInspectionQuadrupedInspectionQuadrupedPlanPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

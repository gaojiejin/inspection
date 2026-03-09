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
  "title": "巡视任务",
  "subtitle": "强调定点采图、热成像回看和异常工位联动。",
  "metrics": [
    {
      "label": "今日任务",
      "value": "17",
      "unit": "项",
      "meta": "自动执行 15 项"
    },
    {
      "label": "定位偏差",
      "value": "0.8",
      "unit": "cm",
      "meta": "平均偏差"
    },
    {
      "label": "异常工位",
      "value": "3",
      "unit": "个",
      "meta": "需复核"
    },
    {
      "label": "采图成功率",
      "value": "99",
      "unit": "%",
      "meta": "连续稳定"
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
      "key": "taskCode",
      "label": "任务编号",
      "placeholder": "请输入任务编号"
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
        "已完成",
        "处理中",
        "告警"
      ]
    }
  ],
  "tableTitle": "轨道巡视任务",
  "tableSubtitle": "与录屏中的任务页保持“列表 + 回放 + 明细”结构。",
  "actionWidth": 280,
  "columns": [
    {
      "prop": "taskCode",
      "label": "任务编号",
      "minWidth": 170
    },
    {
      "prop": "taskName",
      "label": "任务名称",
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
      "minWidth": 110
    },
    {
      "prop": "pointName",
      "label": "异常点位",
      "minWidth": 140
    },
    {
      "prop": "startTime",
      "label": "开始时间",
      "minWidth": 150
    },
    {
      "prop": "result",
      "label": "结果",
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
      "taskCode": "RAIL-TS-251105-01",
      "taskName": "电缆层热像巡视",
      "station": "青海区域公司",
      "lineName": "轨道 1 号线",
      "pointName": "P-18",
      "startTime": "2025-11-05 08:15",
      "result": "正常",
      "status": "已完成",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "回放",
          "type": "green"
        }
      ]
    },
    {
      "taskCode": "RAIL-TS-251105-02",
      "taskName": "逆变器室点检",
      "station": "共和光伏一站",
      "lineName": "轨道 2 号线",
      "pointName": "INV-06",
      "startTime": "2025-11-05 11:24",
      "result": "温升异常",
      "status": "告警",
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
      "taskCode": "RAIL-TS-251105-03",
      "taskName": "储能走廊巡视",
      "station": "青海区域公司",
      "lineName": "储能线",
      "pointName": "ST-04",
      "startTime": "2025-11-05 16:06",
      "result": "待确认",
      "status": "处理中"
    }
  ],
  "insights": [
    {
      "title": "异常复核",
      "subtitle": "重点任务跟踪",
      "items": [
        {
          "label": "热像偏高点",
          "value": "2 处",
          "text": "逆变器室 INV-06 与储能走廊 ST-04。"
        },
        {
          "label": "复核时限",
          "value": "2 小时",
          "text": "超时自动升级为运维工单。"
        }
      ]
    },
    {
      "title": "轨道状态",
      "subtitle": "执行环境",
      "items": [
        {
          "label": "轨道通畅率",
          "value": "100%",
          "text": "无阻挡、无强制人工介入。"
        },
        {
          "label": "停靠精度",
          "value": "优",
          "text": "点位重复采图效果稳定。"
        }
      ]
    },
    {
      "title": "图像回传",
      "subtitle": "数据闭环",
      "items": [
        {
          "label": "图片总数",
          "value": "1,246 张",
          "text": "今日已自动归档。"
        },
        {
          "label": "热视频",
          "value": "17 段",
          "text": "可在回放中心联动查看。"
        }
      ]
    }
  ],
  "detailTitle": "轨道巡视任务详情"
};
export default {
  name: 'SmartInspectionRailInspectionRailTaskPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

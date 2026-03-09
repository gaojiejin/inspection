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
  "badge": "人工巡视",
  "title": "巡视计划",
  "subtitle": "保留人工班组排程、点位清单和复核任务下发。",
  "metrics": [
    {
      "label": "班组计划",
      "value": "14",
      "unit": "个",
      "meta": "含白班/夜班"
    },
    {
      "label": "巡检点位",
      "value": "286",
      "unit": "个",
      "meta": "已全部分配"
    },
    {
      "label": "待交底",
      "value": "2",
      "unit": "个",
      "meta": "夜班计划"
    },
    {
      "label": "覆盖班组",
      "value": "7",
      "unit": "个",
      "meta": "跨场站协同"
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
        "共和光伏一站"
      ]
    },
    {
      "key": "planName",
      "label": "计划名称",
      "placeholder": "请输入计划名称"
    },
    {
      "key": "groupName",
      "label": "执行班组",
      "type": "select",
      "options": [
        "一班",
        "二班",
        "夜巡班",
        "检修班"
      ]
    },
    {
      "key": "status",
      "label": "状态",
      "type": "select",
      "options": [
        "待发布",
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
  "tableTitle": "人工巡视计划",
  "tableSubtitle": "突出班组、点位包和安全交底。",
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
      "prop": "groupName",
      "label": "执行班组",
      "minWidth": 120
    },
    {
      "prop": "pointCount",
      "label": "点位数",
      "minWidth": 90
    },
    {
      "prop": "window",
      "label": "执行窗口",
      "minWidth": 150
    },
    {
      "prop": "owner",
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
      "planCode": "MAN-PL-251105-01",
      "planName": "升压站白班巡视",
      "station": "德令哈升压站",
      "groupName": "一班",
      "pointCount": "42",
      "window": "08:00 - 10:30",
      "owner": "韩江",
      "status": "已发布"
    },
    {
      "planCode": "MAN-PL-251105-02",
      "planName": "储能仓夜班检查",
      "station": "青海区域公司",
      "groupName": "夜巡班",
      "pointCount": "28",
      "window": "20:00 - 22:00",
      "owner": "陈超",
      "status": "待发布"
    },
    {
      "planCode": "MAN-PL-251104-03",
      "planName": "方阵围栏例检",
      "station": "共和光伏一站",
      "groupName": "二班",
      "pointCount": "56",
      "window": "14:00 - 16:30",
      "owner": "王琳",
      "status": "执行中"
    }
  ],
  "insights": [
    {
      "title": "交底情况",
      "subtitle": "计划执行前置条件",
      "items": [
        {
          "label": "安全交底",
          "value": "12 / 14",
          "text": "剩余 2 个夜班计划待班前会确认。"
        },
        {
          "label": "点位卡片",
          "value": "已同步",
          "text": "移动端可查看标准作业卡。"
        }
      ]
    },
    {
      "title": "协同分配",
      "subtitle": "班组资源",
      "items": [
        {
          "label": "跨场站支援",
          "value": "1 班",
          "text": "青海区域公司向德令哈站支援夜巡。"
        },
        {
          "label": "备班人员",
          "value": "4 人",
          "text": "应对临时复核任务。"
        }
      ]
    },
    {
      "title": "执行提示",
      "subtitle": "风险提醒",
      "items": [
        {
          "label": "大风提醒",
          "value": "低",
          "text": "围栏线巡视可正常执行。"
        },
        {
          "label": "照度补充",
          "value": "已完成",
          "text": "主控楼外立面补光正常。"
        }
      ]
    }
  ],
  "detailTitle": "人工巡视计划详情"
};
export default {
  name: 'SmartInspectionManualInspectionManualPlanPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

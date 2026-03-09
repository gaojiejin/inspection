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
  "badge": "无人机巡视",
  "title": "巡视计划",
  "subtitle": "还原录屏中的计划编排、航线发布与机组资源协同场景。",
  "metrics": [
    {
      "label": "生效计划",
      "value": "18",
      "unit": "个",
      "meta": "今日已发布 6 个"
    },
    {
      "label": "待审批计划",
      "value": "4",
      "unit": "个",
      "meta": "涉及 3 个场站"
    },
    {
      "label": "可用机组",
      "value": "12",
      "unit": "组",
      "meta": "含双机库轮值"
    },
    {
      "label": "航线覆盖率",
      "value": "93",
      "unit": "%",
      "meta": "较昨日提升 2%"
    }
  ],
  "filters": [
    {
      "key": "station",
      "label": "场站名称",
      "type": "select",
      "value": "青海区域公司",
      "options": [
        "青海区域公司",
        "共和光伏一站",
        "格尔木储能站"
      ]
    },
    {
      "key": "planName",
      "label": "计划名称",
      "placeholder": "请输入计划名称"
    },
    {
      "key": "cycle",
      "label": "执行周期",
      "type": "select",
      "options": [
        "日计划",
        "周计划",
        "月计划",
        "临时计划"
      ]
    },
    {
      "key": "status",
      "label": "计划状态",
      "type": "select",
      "options": [
        "待审批",
        "已发布",
        "执行中",
        "已归档"
      ]
    }
  ],
  "primaryActions": [
    {
      "label": "新增计划",
      "type": "primary"
    }
  ],
  "secondaryActions": [
    {
      "label": "批量发布",
      "type": "success"
    }
  ],
  "tableTitle": "计划列表",
  "tableSubtitle": "支持航线、窗口和资源联动调度。",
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
      "label": "所属场站",
      "minWidth": 150
    },
    {
      "prop": "cycle",
      "label": "周期",
      "minWidth": 100
    },
    {
      "prop": "route",
      "label": "巡视航线",
      "minWidth": 120
    },
    {
      "prop": "owner",
      "label": "负责人",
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
      "type": "status",
      "minWidth": 110
    }
  ],
  "rows": [
    {
      "planCode": "UAV-PL-251105-01",
      "planName": "西区组串例行巡视",
      "station": "青海区域公司",
      "cycle": "日计划",
      "route": "航线 A-01",
      "owner": "张旭晨",
      "nextTime": "2025-11-06 08:30",
      "status": "已发布",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "编辑",
          "type": "gold"
        }
      ]
    },
    {
      "planCode": "UAV-PL-251105-02",
      "planName": "主变热斑专项复核",
      "station": "共和光伏一站",
      "cycle": "周计划",
      "route": "航线 T-03",
      "owner": "王维",
      "nextTime": "2025-11-06 10:00",
      "status": "待审批",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "提交",
          "type": "green"
        }
      ]
    },
    {
      "planCode": "UAV-PL-251105-03",
      "planName": "北区逆变器精细巡检",
      "station": "青海区域公司",
      "cycle": "日计划",
      "route": "航线 B-11",
      "owner": "李强",
      "nextTime": "2025-11-06 14:30",
      "status": "已发布"
    },
    {
      "planCode": "UAV-PL-251104-04",
      "planName": "储能仓消防通道巡视",
      "station": "格尔木储能站",
      "cycle": "月计划",
      "route": "航线 S-05",
      "owner": "刘雪",
      "nextTime": "2025-11-07 09:20",
      "status": "执行中"
    }
  ],
  "insights": [
    {
      "title": "航线组织",
      "subtitle": "计划概览",
      "items": [
        {
          "label": "标准航线",
          "value": "26 条",
          "text": "覆盖组件区、升压站区与围栏通道。"
        },
        {
          "label": "临时任务窗",
          "value": "08 个",
          "text": "主要集中在热斑复核和异物排查。"
        }
      ]
    },
    {
      "title": "机库资源",
      "subtitle": "机组与备电",
      "items": [
        {
          "label": "在线机库",
          "value": "4 / 5",
          "text": "3 号机库正在执行固件升级。"
        },
        {
          "label": "平均准备时长",
          "value": "12 分钟",
          "text": "包含自检、气象确认和任务下发。"
        }
      ]
    },
    {
      "title": "审核提示",
      "subtitle": "发布前校验",
      "items": [
        {
          "label": "待补飞区",
          "value": "2 个",
          "text": "北二区列阵受风沙影响，需要补充避障点。"
        },
        {
          "label": "气象风险",
          "value": "低",
          "text": "未来 12 小时风速不超过 4 级。"
        }
      ]
    }
  ],
  "detailTitle": "巡视计划详情"
};
export default {
  name: 'SmartInspectionUavInspectionInspectionPlanPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

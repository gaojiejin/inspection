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
  "badge": "资源管理",
  "title": "班组排班",
  "subtitle": "以班组、时段和值守场站为中心还原排班管理页面。",
  "metrics": [
    {
      "label": "排班班组",
      "value": "7",
      "unit": "个",
      "meta": "今日全部到岗"
    },
    {
      "label": "夜班人数",
      "value": "16",
      "unit": "人",
      "meta": "覆盖 3 个场站"
    },
    {
      "label": "调班申请",
      "value": "2",
      "unit": "条",
      "meta": "待审批"
    },
    {
      "label": "空岗风险",
      "value": "0",
      "unit": "项",
      "meta": "资源充足"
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
      "key": "groupName",
      "label": "班组名称",
      "placeholder": "请输入班组名称"
    },
    {
      "key": "shift",
      "label": "班次",
      "type": "select",
      "options": [
        "白班",
        "中班",
        "夜班",
        "检修班"
      ]
    },
    {
      "key": "status",
      "label": "状态",
      "type": "select",
      "options": [
        "已排班",
        "待确认",
        "已调整"
      ]
    }
  ],
  "primaryActions": [
    {
      "label": "新增排班",
      "type": "primary"
    }
  ],
  "tableTitle": "排班列表",
  "tableSubtitle": "支持班组、班次和人员配置追踪。",
  "columns": [
    {
      "prop": "groupName",
      "label": "班组名称",
      "minWidth": 150
    },
    {
      "prop": "shift",
      "label": "班次",
      "minWidth": 100
    },
    {
      "prop": "station",
      "label": "值守场站",
      "minWidth": 150
    },
    {
      "prop": "captain",
      "label": "班长",
      "minWidth": 100
    },
    {
      "prop": "members",
      "label": "成员数",
      "minWidth": 90
    },
    {
      "prop": "date",
      "label": "值班日期",
      "minWidth": 130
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
      "groupName": "夜巡班 A",
      "shift": "夜班",
      "station": "青海区域公司",
      "captain": "陈超",
      "members": "6",
      "date": "2025-11-05",
      "status": "已排班"
    },
    {
      "groupName": "升压站一班",
      "shift": "白班",
      "station": "德令哈升压站",
      "captain": "韩江",
      "members": "5",
      "date": "2025-11-05",
      "status": "已排班"
    },
    {
      "groupName": "储能检修班",
      "shift": "检修班",
      "station": "格尔木储能站",
      "captain": "刘雪",
      "members": "4",
      "date": "2025-11-06",
      "status": "待确认"
    },
    {
      "groupName": "方阵二班",
      "shift": "中班",
      "station": "共和光伏一站",
      "captain": "王琳",
      "members": "5",
      "date": "2025-11-06",
      "status": "已调整"
    }
  ],
  "insights": [
    {
      "title": "值守覆盖",
      "subtitle": "关键时段排班",
      "items": [
        {
          "label": "夜班覆盖",
          "value": "100%",
          "text": "关键场站均有夜班驻守。"
        },
        {
          "label": "双岗配置",
          "value": "3 组",
          "text": "主变与储能仓为重点双岗区域。"
        }
      ]
    },
    {
      "title": "调班记录",
      "subtitle": "临时调整情况",
      "items": [
        {
          "label": "待审批",
          "value": "2 条",
          "text": "均为临时复核任务引起。"
        },
        {
          "label": "已通过",
          "value": "5 条",
          "text": "系统已同步到移动端。"
        }
      ]
    },
    {
      "title": "人员能力",
      "subtitle": "专业配置",
      "items": [
        {
          "label": "持证上岗",
          "value": "100%",
          "text": "全部人员证照在有效期内。"
        },
        {
          "label": "多能工",
          "value": "9 人",
          "text": "可跨巡视、检修和告警处置。"
        }
      ]
    }
  ],
  "detailTitle": "排班详情"
};
export default {
  name: 'ResourceManagementResourceCenterPersonnelSchedulePage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

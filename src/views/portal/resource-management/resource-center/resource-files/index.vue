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
  "title": "资料档案",
  "subtitle": "将录屏中的资料类页面整理为标准档案管理视图。",
  "metrics": [
    {
      "label": "档案总数",
      "value": "1,842",
      "unit": "份",
      "meta": "本月新增 43 份"
    },
    {
      "label": "待更新资料",
      "value": "12",
      "unit": "份",
      "meta": "含图纸和作业卡"
    },
    {
      "label": "高频查阅",
      "value": "86",
      "unit": "次",
      "meta": "近 7 日"
    },
    {
      "label": "归档完整率",
      "value": "97",
      "unit": "%",
      "meta": "持续提升"
    }
  ],
  "filters": [
    {
      "key": "category",
      "label": "资料类别",
      "type": "select",
      "options": [
        "图纸资料",
        "巡视报告",
        "检修文档",
        "制度文件"
      ]
    },
    {
      "key": "fileName",
      "label": "资料名称",
      "placeholder": "请输入资料名称"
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
        "有效",
        "待更新",
        "归档"
      ]
    }
  ],
  "secondaryActions": [
    {
      "label": "批量归档",
      "type": "success"
    }
  ],
  "tableTitle": "资料列表",
  "tableSubtitle": "支持查看、下载和版本追踪。",
  "columns": [
    {
      "prop": "fileName",
      "label": "资料名称",
      "minWidth": 190
    },
    {
      "prop": "category",
      "label": "资料类别",
      "minWidth": 130
    },
    {
      "prop": "station",
      "label": "场站",
      "minWidth": 140
    },
    {
      "prop": "owner",
      "label": "归属人",
      "minWidth": 100
    },
    {
      "prop": "updatedAt",
      "label": "更新时间",
      "minWidth": 150
    },
    {
      "prop": "version",
      "label": "版本",
      "minWidth": 90
    },
    {
      "prop": "status",
      "label": "状态",
      "minWidth": 90,
      "type": "status",
      "statusMap": {
        "有效": "success",
        "待更新": "warning",
        "归档": "info"
      }
    }
  ],
  "rows": [
    {
      "fileName": "格尔木储能站主接线图",
      "category": "图纸资料",
      "station": "格尔木储能站",
      "owner": "李辰",
      "updatedAt": "2025-11-03 18:12",
      "version": "V3.2",
      "status": "有效",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "下载",
          "type": "green"
        }
      ]
    },
    {
      "fileName": "主变热像巡视专项报告",
      "category": "巡视报告",
      "station": "青海区域公司",
      "owner": "刘雪",
      "updatedAt": "2025-11-05 09:50",
      "version": "V1.0",
      "status": "有效",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "下载",
          "type": "green"
        }
      ]
    },
    {
      "fileName": "储能仓消防联动作业卡",
      "category": "制度文件",
      "station": "格尔木储能站",
      "owner": "陈超",
      "updatedAt": "2025-10-29 14:20",
      "version": "V2.1",
      "status": "待更新"
    }
  ],
  "insights": [
    {
      "title": "版本治理",
      "subtitle": "资料有效性",
      "items": [
        {
          "label": "待更新资料",
          "value": "12 份",
          "text": "主要集中在作业指导书和点位图。"
        },
        {
          "label": "过期提醒",
          "value": "3 份",
          "text": "系统已通知资料管理员。"
        }
      ]
    },
    {
      "title": "访问热度",
      "subtitle": "近期高频文档",
      "items": [
        {
          "label": "主接线图",
          "value": "26 次",
          "text": "多用于检修计划和巡视复盘。"
        },
        {
          "label": "热像专项报告",
          "value": "18 次",
          "text": "告警联动后查阅明显增加。"
        }
      ]
    },
    {
      "title": "归档策略",
      "subtitle": "资料生命周期",
      "items": [
        {
          "label": "自动归档",
          "value": "已启用",
          "text": "历史报告在 90 天后自动归档。"
        },
        {
          "label": "权限同步",
          "value": "正常",
          "text": "用户角色与资料可见范围一致。"
        }
      ]
    }
  ],
  "detailTitle": "资料详情"
};
export default {
  name: 'ResourceManagementResourceCenterResourceFilesPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

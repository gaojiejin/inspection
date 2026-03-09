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
  "title": "告警规则",
  "subtitle": "展示规则策略、触发条件和联动动作，契合录屏中的配置视图。",
  "metrics": [
    {
      "label": "启用规则",
      "value": "24",
      "unit": "条",
      "meta": "图像类 11 条"
    },
    {
      "label": "待优化规则",
      "value": "3",
      "unit": "条",
      "meta": "误报偏高"
    },
    {
      "label": "联动动作",
      "value": "16",
      "unit": "项",
      "meta": "含短信/工单/广播"
    },
    {
      "label": "平均命中率",
      "value": "91",
      "unit": "%",
      "meta": "最近 7 日"
    }
  ],
  "filters": [
    {
      "key": "scene",
      "label": "业务场景",
      "type": "select",
      "options": [
        "无人机巡视",
        "机器狗巡视",
        "轨道巡视",
        "设备遥测"
      ]
    },
    {
      "key": "ruleName",
      "label": "规则名称",
      "placeholder": "请输入规则名称"
    },
    {
      "key": "status",
      "label": "启用状态",
      "type": "select",
      "options": [
        "启用",
        "停用"
      ]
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
    }
  ],
  "primaryActions": [
    {
      "label": "新增规则",
      "type": "primary"
    }
  ],
  "secondaryActions": [
    {
      "label": "策略发布",
      "type": "success"
    }
  ],
  "tableTitle": "规则清单",
  "tableSubtitle": "支持规则查看、编辑和启停。",
  "columns": [
    {
      "prop": "ruleName",
      "label": "规则名称",
      "minWidth": 180
    },
    {
      "prop": "scene",
      "label": "业务场景",
      "minWidth": 130
    },
    {
      "prop": "trigger",
      "label": "触发条件",
      "minWidth": 180
    },
    {
      "prop": "level",
      "label": "告警级别",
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
      "prop": "action",
      "label": "联动动作",
      "minWidth": 180
    },
    {
      "prop": "updatedAt",
      "label": "更新时间",
      "minWidth": 150
    },
    {
      "prop": "status",
      "label": "状态",
      "minWidth": 100,
      "type": "status",
      "statusMap": {
        "启用": "success",
        "停用": "danger"
      }
    }
  ],
  "rows": [
    {
      "ruleName": "主变热像超温规则",
      "scene": "无人机巡视",
      "trigger": "温差 > 8℃ 且连续 2 帧命中",
      "level": "紧急",
      "action": "生成工单 + 短信提醒",
      "updatedAt": "2025-11-05 09:20",
      "status": "启用",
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
      "ruleName": "储能仓烟感波动规则",
      "scene": "设备遥测",
      "trigger": "烟感值连续 30 秒波动",
      "level": "严重",
      "action": "联动排风 + 告警广播",
      "updatedAt": "2025-11-05 08:52",
      "status": "启用"
    },
    {
      "ruleName": "围栏门禁未闭合规则",
      "scene": "人工巡视",
      "trigger": "门禁状态 5 分钟未恢复",
      "level": "提示",
      "action": "推送班组负责人",
      "updatedAt": "2025-11-04 16:40",
      "status": "停用"
    }
  ],
  "insights": [
    {
      "title": "规则质量",
      "subtitle": "近 7 天评估",
      "items": [
        {
          "label": "高命中规则",
          "value": "7 条",
          "text": "主要集中在温升与门禁异常。"
        },
        {
          "label": "误报偏高",
          "value": "3 条",
          "text": "需调整识别阈值与联动条件。"
        }
      ]
    },
    {
      "title": "联动策略",
      "subtitle": "处置动作分布",
      "items": [
        {
          "label": "自动工单",
          "value": "9 条",
          "text": "高等级告警全部自动转工单。"
        },
        {
          "label": "消息通知",
          "value": "16 条",
          "text": "覆盖短信、站内消息和广播。"
        }
      ]
    },
    {
      "title": "配置提示",
      "subtitle": "发布前检查",
      "items": [
        {
          "label": "未绑定设备",
          "value": "1 条",
          "text": "建议补充储能仓新设备映射。"
        },
        {
          "label": "待审批修改",
          "value": "2 条",
          "text": "涉及紧急告警阈值调整。"
        }
      ]
    }
  ],
  "detailTitle": "告警规则详情"
};
export default {
  name: 'AlarmManagementAlarmCenterGroupRuleCenterPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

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
  "badge": "系统管理",
  "title": "角色策略",
  "subtitle": "聚焦角色权限、数据范围和策略发布时间。",
  "metrics": [
    {
      "label": "系统角色",
      "value": "12",
      "unit": "个",
      "meta": "内置 5 个"
    },
    {
      "label": "启用策略",
      "value": "28",
      "unit": "条",
      "meta": "细粒度数据权限"
    },
    {
      "label": "待发布变更",
      "value": "2",
      "unit": "项",
      "meta": "涉及巡视模块"
    },
    {
      "label": "覆盖用户",
      "value": "96",
      "unit": "人",
      "meta": "全部已映射角色"
    }
  ],
  "filters": [
    {
      "key": "roleName",
      "label": "角色名称",
      "placeholder": "请输入角色名称"
    },
    {
      "key": "scope",
      "label": "数据范围",
      "type": "select",
      "options": [
        "全场站",
        "所属场站",
        "班组内",
        "只读"
      ]
    },
    {
      "key": "status",
      "label": "状态",
      "type": "select",
      "options": [
        "启用",
        "停用"
      ]
    },
    {
      "key": "policy",
      "label": "策略类型",
      "type": "select",
      "options": [
        "功能权限",
        "数据权限",
        "审批权限"
      ]
    }
  ],
  "primaryActions": [
    {
      "label": "新增角色",
      "type": "primary"
    }
  ],
  "secondaryActions": [
    {
      "label": "策略发布",
      "type": "success"
    }
  ],
  "tableTitle": "角色策略列表",
  "tableSubtitle": "支持角色配置与策略发布。",
  "columns": [
    {
      "prop": "roleName",
      "label": "角色名称",
      "minWidth": 160
    },
    {
      "prop": "users",
      "label": "关联用户",
      "minWidth": 100
    },
    {
      "prop": "scope",
      "label": "数据范围",
      "minWidth": 120
    },
    {
      "prop": "policy",
      "label": "策略类型",
      "minWidth": 120
    },
    {
      "prop": "updatedAt",
      "label": "更新时间",
      "minWidth": 150
    },
    {
      "prop": "publisher",
      "label": "发布人",
      "minWidth": 100
    },
    {
      "prop": "status",
      "label": "状态",
      "minWidth": 90,
      "type": "status",
      "statusMap": {
        "启用": "success",
        "停用": "danger"
      }
    }
  ],
  "rows": [
    {
      "roleName": "巡视班长",
      "users": "14",
      "scope": "所属场站",
      "policy": "功能权限",
      "updatedAt": "2025-11-05 09:18",
      "publisher": "admin",
      "status": "启用",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "配置",
          "type": "gold"
        }
      ]
    },
    {
      "roleName": "运维工程师",
      "users": "18",
      "scope": "全场站",
      "policy": "审批权限",
      "updatedAt": "2025-11-04 16:38",
      "publisher": "admin",
      "status": "启用"
    },
    {
      "roleName": "值守人员",
      "users": "23",
      "scope": "班组内",
      "policy": "数据权限",
      "updatedAt": "2025-11-03 11:26",
      "publisher": "系统管理员",
      "status": "启用"
    },
    {
      "roleName": "外协访客",
      "users": "6",
      "scope": "只读",
      "policy": "功能权限",
      "updatedAt": "2025-10-29 10:08",
      "publisher": "admin",
      "status": "停用"
    }
  ],
  "insights": [
    {
      "title": "权限边界",
      "subtitle": "策略分布",
      "items": [
        {
          "label": "全场站权限",
          "value": "3 角色",
          "text": "仅管理员和核心运维角色拥有。"
        },
        {
          "label": "审批角色",
          "value": "4 角色",
          "text": "涉及计划、工单和策略发布。"
        }
      ]
    },
    {
      "title": "变更发布",
      "subtitle": "待办事项",
      "items": [
        {
          "label": "待发布",
          "value": "2 项",
          "text": "与机器狗巡视和告警策略联动有关。"
        },
        {
          "label": "历史回滚",
          "value": "1 次",
          "text": "最近 30 天仅一次回滚。"
        }
      ]
    },
    {
      "title": "审计情况",
      "subtitle": "权限巡检",
      "items": [
        {
          "label": "异常授权",
          "value": "0 项",
          "text": "最近巡检未发现越权配置。"
        },
        {
          "label": "策略命中日志",
          "value": "正常",
          "text": "审计链路完整。"
        }
      ]
    }
  ],
  "detailTitle": "角色策略详情"
};
export default {
  name: 'SystemManagementSystemCenterRoleStrategyPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

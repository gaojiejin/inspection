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
  "title": "用户管理",
  "subtitle": "以若依式用户列表为基础，贴合录屏中的蓝色管控风格。",
  "metrics": [
    {
      "label": "系统用户",
      "value": "96",
      "unit": "人",
      "meta": "启用 91 人"
    },
    {
      "label": "巡检账号",
      "value": "34",
      "unit": "个",
      "meta": "含机器人账号"
    },
    {
      "label": "7日登录",
      "value": "82",
      "unit": "人",
      "meta": "活跃度稳定"
    },
    {
      "label": "待开通",
      "value": "3",
      "unit": "人",
      "meta": "新入场人员"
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
      "key": "username",
      "label": "账号",
      "placeholder": "请输入账号"
    },
    {
      "key": "role",
      "label": "角色",
      "type": "select",
      "options": [
        "管理员",
        "巡视班长",
        "运维工程师",
        "值守人员"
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
    }
  ],
  "primaryActions": [
    {
      "label": "新增用户",
      "type": "primary"
    }
  ],
  "secondaryActions": [
    {
      "label": "导出",
      "type": "flat"
    }
  ],
  "tableTitle": "用户列表",
  "tableSubtitle": "支持账号、角色和场站维度管理。",
  "columns": [
    {
      "prop": "username",
      "label": "账号",
      "minWidth": 120
    },
    {
      "prop": "name",
      "label": "姓名",
      "minWidth": 100
    },
    {
      "prop": "role",
      "label": "角色",
      "minWidth": 140
    },
    {
      "prop": "station",
      "label": "所属场站",
      "minWidth": 140
    },
    {
      "prop": "phone",
      "label": "手机号",
      "minWidth": 130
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
    },
    {
      "prop": "lastLogin",
      "label": "最近登录",
      "minWidth": 150
    }
  ],
  "rows": [
    {
      "username": "admin",
      "name": "系统管理员",
      "role": "管理员",
      "station": "青海区域公司",
      "phone": "13800000001",
      "status": "启用",
      "lastLogin": "2025-11-05 11:20",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "重置",
          "type": "gold"
        }
      ]
    },
    {
      "username": "patrol_leader",
      "name": "韩江",
      "role": "巡视班长",
      "station": "德令哈升压站",
      "phone": "13800000022",
      "status": "启用",
      "lastLogin": "2025-11-05 10:42"
    },
    {
      "username": "om_engineer",
      "name": "刘雪",
      "role": "运维工程师",
      "station": "格尔木储能站",
      "phone": "13800000035",
      "status": "启用",
      "lastLogin": "2025-11-05 09:58"
    },
    {
      "username": "night_guard",
      "name": "陈超",
      "role": "值守人员",
      "station": "青海区域公司",
      "phone": "13800000046",
      "status": "停用",
      "lastLogin": "2025-11-02 21:15"
    }
  ],
  "insights": [
    {
      "title": "权限覆盖",
      "subtitle": "账号结构",
      "items": [
        {
          "label": "管理员",
          "value": "4 人",
          "text": "具备全局配置与审批权限。"
        },
        {
          "label": "巡视执行",
          "value": "53 人",
          "text": "覆盖无人机、机器狗、轨道与人工巡视。"
        }
      ]
    },
    {
      "title": "账号安全",
      "subtitle": "近期巡检",
      "items": [
        {
          "label": "长期未登录",
          "value": "6 人",
          "text": "建议回收或重新分配。"
        },
        {
          "label": "弱口令提醒",
          "value": "0 人",
          "text": "当前已全部整改。"
        }
      ]
    },
    {
      "title": "开通申请",
      "subtitle": "待办事项",
      "items": [
        {
          "label": "待审批账号",
          "value": "3 个",
          "text": "两名新入场值守人员和一名外协工程师。"
        },
        {
          "label": "角色变更",
          "value": "1 项",
          "text": "巡视班长岗位调整。"
        }
      ]
    }
  ],
  "detailTitle": "用户详情"
};
export default {
  name: 'SystemManagementSystemCenterUserCenterPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

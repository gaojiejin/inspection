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
  "badge": "设备管理",
  "title": "备件仓库",
  "subtitle": "补齐仓储库存、预警与领用记录页面。",
  "metrics": [
    {
      "label": "备件种类",
      "value": "186",
      "unit": "类",
      "meta": "本月新增 12 类"
    },
    {
      "label": "安全库存预警",
      "value": "9",
      "unit": "项",
      "meta": "需补货"
    },
    {
      "label": "本周领用",
      "value": "27",
      "unit": "次",
      "meta": "与工单联动"
    },
    {
      "label": "在途采购",
      "value": "5",
      "unit": "项",
      "meta": "预计 2 日内到货"
    }
  ],
  "filters": [
    {
      "key": "station",
      "label": "仓库",
      "type": "select",
      "options": [
        "中心仓",
        "德令哈备件库",
        "格尔木储能仓"
      ]
    },
    {
      "key": "spareName",
      "label": "备件名称",
      "placeholder": "请输入备件名称"
    },
    {
      "key": "category",
      "label": "备件类别",
      "type": "select",
      "options": [
        "电气一次",
        "电气二次",
        "消防",
        "通讯"
      ]
    },
    {
      "key": "status",
      "label": "库存状态",
      "type": "select",
      "options": [
        "充足",
        "预警",
        "缺货"
      ]
    }
  ],
  "tableTitle": "备件库存",
  "tableSubtitle": "展示库存、预警和关联工单。",
  "columns": [
    {
      "prop": "spareCode",
      "label": "备件编码",
      "minWidth": 150
    },
    {
      "prop": "spareName",
      "label": "备件名称",
      "minWidth": 160
    },
    {
      "prop": "category",
      "label": "类别",
      "minWidth": 120
    },
    {
      "prop": "station",
      "label": "所在仓库",
      "minWidth": 140
    },
    {
      "prop": "spec",
      "label": "规格型号",
      "minWidth": 150
    },
    {
      "prop": "stock",
      "label": "库存量",
      "minWidth": 90
    },
    {
      "prop": "safeStock",
      "label": "安全库存",
      "minWidth": 90
    },
    {
      "prop": "status",
      "label": "状态",
      "minWidth": 90,
      "type": "status",
      "statusMap": {
        "充足": "success",
        "预警": "warning",
        "缺货": "danger"
      }
    }
  ],
  "rows": [
    {
      "spareCode": "SP-001",
      "spareName": "主变温度传感器",
      "category": "电气一次",
      "station": "中心仓",
      "spec": "PT100 / 4-20mA",
      "stock": "18",
      "safeStock": "6",
      "status": "充足"
    },
    {
      "spareCode": "SP-024",
      "spareName": "烟感探头",
      "category": "消防",
      "station": "格尔木储能仓",
      "spec": "JTW-ZD-01",
      "stock": "4",
      "safeStock": "6",
      "status": "预警"
    },
    {
      "spareCode": "SP-058",
      "spareName": "门禁控制板",
      "category": "通讯",
      "station": "德令哈备件库",
      "spec": "DS-K4",
      "stock": "0",
      "safeStock": "2",
      "status": "缺货"
    },
    {
      "spareCode": "SP-076",
      "spareName": "逆变器散热风扇",
      "category": "电气二次",
      "station": "中心仓",
      "spec": "SG2500-FAN",
      "stock": "11",
      "safeStock": "5",
      "status": "充足"
    }
  ],
  "insights": [
    {
      "title": "补货提醒",
      "subtitle": "库存风险",
      "items": [
        {
          "label": "缺货件",
          "value": "3 项",
          "text": "门禁控制板、红外补光灯与光纤收发器。"
        },
        {
          "label": "在途采购",
          "value": "5 项",
          "text": "已绑定相关工单和检修计划。"
        }
      ]
    },
    {
      "title": "领用记录",
      "subtitle": "本周高频备件",
      "items": [
        {
          "label": "烟感探头",
          "value": "6 个",
          "text": "储能仓专项排查消耗较高。"
        },
        {
          "label": "门禁磁力锁",
          "value": "4 套",
          "text": "围栏门禁整改使用。"
        }
      ]
    },
    {
      "title": "仓储状态",
      "subtitle": "环境与盘点",
      "items": [
        {
          "label": "最近盘点",
          "value": "2025-11-04",
          "text": "账实一致率 99.2%。"
        },
        {
          "label": "环境告警",
          "value": "0 条",
          "text": "温湿度正常。"
        }
      ]
    }
  ],
  "detailTitle": "备件详情"
};
export default {
  name: 'DeviceManagementDeviceCenterSpareOverviewPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

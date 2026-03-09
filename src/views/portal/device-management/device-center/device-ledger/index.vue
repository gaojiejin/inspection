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
  "title": "设备总览",
  "subtitle": "围绕设备在线、健康度和巡视关联信息进行台账化展示。",
  "metrics": [
    {
      "label": "接入设备",
      "value": "1,286",
      "unit": "台",
      "meta": "在线 1,247 台"
    },
    {
      "label": "重点设备",
      "value": "42",
      "unit": "台",
      "meta": "主变、储能簇、逆变器"
    },
    {
      "label": "待检修设备",
      "value": "7",
      "unit": "台",
      "meta": "已触发计划联动"
    },
    {
      "label": "健康均值",
      "value": "94",
      "unit": "分",
      "meta": "周环比 +1"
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
      "key": "deviceName",
      "label": "设备名称",
      "placeholder": "请输入设备名称"
    },
    {
      "key": "deviceType",
      "label": "设备类型",
      "type": "select",
      "options": [
        "主变压器",
        "逆变器",
        "储能单元",
        "门禁"
      ]
    },
    {
      "key": "onlineStatus",
      "label": "在线状态",
      "type": "select",
      "options": [
        "在线",
        "离线",
        "告警"
      ]
    }
  ],
  "tableTitle": "设备台账",
  "tableSubtitle": "支持在线状态、健康度和最近巡视记录联动。",
  "columns": [
    {
      "prop": "deviceCode",
      "label": "设备编码",
      "minWidth": 160
    },
    {
      "prop": "deviceName",
      "label": "设备名称",
      "minWidth": 160
    },
    {
      "prop": "station",
      "label": "场站",
      "minWidth": 140
    },
    {
      "prop": "deviceType",
      "label": "设备类型",
      "minWidth": 120
    },
    {
      "prop": "brand",
      "label": "品牌/型号",
      "minWidth": 140
    },
    {
      "prop": "onlineStatus",
      "label": "在线状态",
      "minWidth": 100,
      "type": "status",
      "statusMap": {
        "在线": "success",
        "离线": "danger",
        "告警": "warning"
      }
    },
    {
      "prop": "lastInspect",
      "label": "最近巡视",
      "minWidth": 150
    },
    {
      "prop": "health",
      "label": "健康度",
      "minWidth": 90
    }
  ],
  "rows": [
    {
      "deviceCode": "DEV-T1-001",
      "deviceName": "主变 T1",
      "station": "格尔木储能站",
      "deviceType": "主变压器",
      "brand": "西电 / SFSZ11",
      "onlineStatus": "告警",
      "lastInspect": "2025-11-05 09:48",
      "health": "82"
    },
    {
      "deviceCode": "DEV-INV-009",
      "deviceName": "INV-09",
      "station": "青海区域公司",
      "deviceType": "逆变器",
      "brand": "阳光 / SG2500",
      "onlineStatus": "在线",
      "lastInspect": "2025-11-05 10:13",
      "health": "95"
    },
    {
      "deviceCode": "DEV-ESS-B08",
      "deviceName": "储能簇 B08",
      "station": "格尔木储能站",
      "deviceType": "储能单元",
      "brand": "海博思创 / 3.45MWh",
      "onlineStatus": "在线",
      "lastInspect": "2025-11-05 11:05",
      "health": "93"
    },
    {
      "deviceCode": "DEV-GATE-02",
      "deviceName": "围栏门禁 02",
      "station": "德令哈升压站",
      "deviceType": "门禁",
      "brand": "海康 / DS-K4",
      "onlineStatus": "离线",
      "lastInspect": "2025-11-05 08:24",
      "health": "76"
    }
  ],
  "insights": [
    {
      "title": "设备健康",
      "subtitle": "重点设备观察",
      "items": [
        {
          "label": "健康低于 85",
          "value": "7 台",
          "text": "已自动进入检修计划池。"
        },
        {
          "label": "连续告警",
          "value": "2 台",
          "text": "建议现场复测。"
        }
      ]
    },
    {
      "title": "巡视联动",
      "subtitle": "最近一次巡检结果",
      "items": [
        {
          "label": "图像命中异常",
          "value": "5 台",
          "text": "与缺陷识别结果联动展示。"
        },
        {
          "label": "已复核设备",
          "value": "3 台",
          "text": "处理结果已回写台账。"
        }
      ]
    },
    {
      "title": "在线状态",
      "subtitle": "实时接入概况",
      "items": [
        {
          "label": "通信中断",
          "value": "4 台",
          "text": "主要集中在边缘门禁设备。"
        },
        {
          "label": "稳定在线",
          "value": "1,247 台",
          "text": "整体接入状态健康。"
        }
      ]
    }
  ],
  "detailTitle": "设备详情"
};
export default {
  name: 'DeviceManagementDeviceCenterDeviceLedgerPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

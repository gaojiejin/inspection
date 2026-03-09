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
  "badge": "四足机器狗巡视",
  "title": "巡视任务",
  "subtitle": "面向站内地面巡视任务，突出多设备联动和异常点回放。",
  "metrics": [
    {
      "label": "今日任务",
      "value": "21",
      "unit": "项",
      "meta": "夜巡 8 项"
    },
    {
      "label": "待回放",
      "value": "3",
      "unit": "项",
      "meta": "含温升复核"
    },
    {
      "label": "平均路线",
      "value": "1.6",
      "unit": "km",
      "meta": "单次执行"
    },
    {
      "label": "自主成功率",
      "value": "96",
      "unit": "%",
      "meta": "避障稳定"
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
      "key": "taskCode",
      "label": "任务编号",
      "placeholder": "请输入任务编号"
    },
    {
      "key": "robot",
      "label": "执行机器人",
      "type": "select",
      "options": [
        "SP-DOG-01",
        "SP-DOG-02",
        "SP-DOG-03",
        "SP-DOG-05"
      ]
    },
    {
      "key": "status",
      "label": "状态",
      "type": "select",
      "options": [
        "已完成",
        "处理中",
        "待处理",
        "告警"
      ]
    }
  ],
  "tableTitle": "任务列表",
  "tableSubtitle": "支持回放、异常复核和现场处置。",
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
      "prop": "robot",
      "label": "执行机器人",
      "minWidth": 120
    },
    {
      "prop": "area",
      "label": "巡视区域",
      "minWidth": 140
    },
    {
      "prop": "startTime",
      "label": "开始时间",
      "minWidth": 150
    },
    {
      "prop": "result",
      "label": "识别结果",
      "minWidth": 110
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
      "taskCode": "DOG-TS-251105-01",
      "taskName": "主控楼夜间巡视",
      "station": "青海区域公司",
      "robot": "SP-DOG-01",
      "area": "主控楼一层",
      "startTime": "2025-11-05 20:12",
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
      "taskCode": "DOG-TS-251105-02",
      "taskName": "储能仓温升复核",
      "station": "格尔木储能站",
      "robot": "SP-DOG-02",
      "area": "储能仓 B 区",
      "startTime": "2025-11-05 09:16",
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
      "taskCode": "DOG-TS-251105-03",
      "taskName": "开关室通道巡视",
      "station": "德令哈升压站",
      "robot": "SP-DOG-03",
      "area": "高压开关室",
      "startTime": "2025-11-05 14:05",
      "result": "正常",
      "status": "处理中"
    }
  ],
  "insights": [
    {
      "title": "异常点位",
      "subtitle": "需二次核查",
      "items": [
        {
          "label": "热成像超温",
          "value": "2 处",
          "text": "储能仓 B 区温升超过阈值 8.6℃。"
        },
        {
          "label": "气体浓度波动",
          "value": "1 处",
          "text": "建议联动门禁与排风系统。"
        }
      ]
    },
    {
      "title": "执行效率",
      "subtitle": "地面巡视稳定性",
      "items": [
        {
          "label": "平均停留时长",
          "value": "48 秒",
          "text": "重点设备前自动驻停采图。"
        },
        {
          "label": "自主避障",
          "value": "31 次",
          "text": "未发生强制人工接管。"
        }
      ]
    },
    {
      "title": "链路质量",
      "subtitle": "站内中继覆盖",
      "items": [
        {
          "label": "信号优",
          "value": "89%",
          "text": "主要盲区已由中继补齐。"
        },
        {
          "label": "回传视频",
          "value": "100%",
          "text": "全部任务可回看。"
        }
      ]
    }
  ],
  "detailTitle": "机器狗巡视任务详情"
};
export default {
  name: 'SmartInspectionQuadrupedInspectionQuadrupedTaskPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

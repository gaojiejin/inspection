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
  "title": "巡视任务",
  "subtitle": "围绕人工班组执行结果、缺陷记录和工单联动进行展示。",
  "metrics": [
    {
      "label": "今日任务",
      "value": "29",
      "unit": "项",
      "meta": "人工补录 6 项"
    },
    {
      "label": "缺陷上报",
      "value": "5",
      "unit": "项",
      "meta": "待复核 2 项"
    },
    {
      "label": "任务完成率",
      "value": "87",
      "unit": "%",
      "meta": "已高于周平均"
    },
    {
      "label": "平均用时",
      "value": "38",
      "unit": "分钟",
      "meta": "单任务均值"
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
      "key": "taskCode",
      "label": "任务编号",
      "placeholder": "请输入任务编号"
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
        "已完成",
        "处理中",
        "待处理",
        "告警"
      ]
    }
  ],
  "tableTitle": "人工巡视任务",
  "tableSubtitle": "支持查看、提交缺陷和转运维。",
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
      "prop": "groupName",
      "label": "执行班组",
      "minWidth": 120
    },
    {
      "prop": "inspector",
      "label": "巡视人",
      "minWidth": 100
    },
    {
      "prop": "time",
      "label": "巡视时间",
      "minWidth": 150
    },
    {
      "prop": "result",
      "label": "结果",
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
      "taskCode": "MAN-TS-251105-01",
      "taskName": "升压站白班巡视",
      "station": "德令哈升压站",
      "groupName": "一班",
      "inspector": "韩江",
      "time": "2025-11-05 09:20",
      "result": "正常",
      "status": "已完成"
    },
    {
      "taskCode": "MAN-TS-251105-02",
      "taskName": "储能仓夜班检查",
      "station": "青海区域公司",
      "groupName": "夜巡班",
      "inspector": "陈超",
      "time": "2025-11-05 20:18",
      "result": "异响待核",
      "status": "处理中",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "缺陷提报",
          "type": "gold"
        }
      ]
    },
    {
      "taskCode": "MAN-TS-251105-03",
      "taskName": "方阵围栏例检",
      "station": "共和光伏一站",
      "groupName": "二班",
      "inspector": "王琳",
      "time": "2025-11-05 15:02",
      "result": "围栏松动",
      "status": "告警",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "转工单",
          "type": "green"
        }
      ]
    }
  ],
  "insights": [
    {
      "title": "缺陷闭环",
      "subtitle": "人工发现问题跟踪",
      "items": [
        {
          "label": "已转工单",
          "value": "3 项",
          "text": "围栏松动、风机噪音和照明故障。"
        },
        {
          "label": "待现场复核",
          "value": "2 项",
          "text": "主要为异响和门禁告警。"
        }
      ]
    },
    {
      "title": "移动端回传",
      "subtitle": "拍照与语音记录",
      "items": [
        {
          "label": "图片上传",
          "value": "184 张",
          "text": "已自动关联到对应任务。"
        },
        {
          "label": "语音备注",
          "value": "22 条",
          "text": "支持后续复盘。"
        }
      ]
    },
    {
      "title": "班组状态",
      "subtitle": "人员执行情况",
      "items": [
        {
          "label": "在岗率",
          "value": "100%",
          "text": "今日排班全部到岗。"
        },
        {
          "label": "超时任务",
          "value": "1 项",
          "text": "已发起督办提醒。"
        }
      ]
    }
  ],
  "detailTitle": "人工巡视任务详情"
};
export default {
  name: 'SmartInspectionManualInspectionManualTaskPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

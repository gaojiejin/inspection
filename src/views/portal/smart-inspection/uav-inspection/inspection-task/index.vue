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
  "title": "巡视任务",
  "subtitle": "围绕录屏中的主列表页，还原任务查询、处置和结果回看。",
  "metrics": [
    {
      "label": "今日任务",
      "value": "32",
      "unit": "项",
      "meta": "完成率 84%"
    },
    {
      "label": "异常复核",
      "value": "6",
      "unit": "项",
      "meta": "含热斑与遮挡"
    },
    {
      "label": "平均航时",
      "value": "26",
      "unit": "分钟",
      "meta": "单架次均值"
    },
    {
      "label": "数据回传",
      "value": "98",
      "unit": "%",
      "meta": "链路状态稳定"
    }
  ],
  "filters": [
    {
      "key": "station",
      "label": "站点名称",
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
      "key": "taskCode",
      "label": "任务编号",
      "placeholder": "请输入任务编号"
    },
    {
      "key": "startTime",
      "label": "巡视时间",
      "type": "daterange",
      "value": []
    }
  ],
  "primaryActions": [
    {
      "label": "新增",
      "type": "primary"
    }
  ],
  "tableTitle": "任务清单",
  "tableSubtitle": "保留查看、远程巡视和结果提交入口。",
  "actionWidth": 280,
  "columns": [
    {
      "prop": "station",
      "label": "站点名称",
      "minWidth": 150
    },
    {
      "prop": "planType",
      "label": "计划类型",
      "minWidth": 110
    },
    {
      "prop": "planName",
      "label": "计划名称",
      "minWidth": 140
    },
    {
      "prop": "taskCode",
      "label": "任务编号",
      "minWidth": 170
    },
    {
      "prop": "owner",
      "label": "工作负责人",
      "minWidth": 110
    },
    {
      "prop": "startTime",
      "label": "巡视时间",
      "minWidth": 160
    },
    {
      "prop": "inspectType",
      "label": "巡视类型",
      "minWidth": 120
    },
    {
      "prop": "targetType",
      "label": "巡视对象",
      "minWidth": 120
    },
    {
      "prop": "deviceName",
      "label": "设备名称",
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
      "station": "110kV 仁佳光伏站",
      "planType": "临时计划",
      "planName": "66-71",
      "taskCode": "WRJ-RJJC-251105-01",
      "owner": "zxhc",
      "startTime": "2025-11-05 09:18",
      "inspectType": "光伏巡检",
      "targetType": "发电区域",
      "deviceName": "RJ71; RJ66",
      "status": "已完成",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "远程巡视",
          "type": "gold"
        },
        {
          "label": "数据提交",
          "type": "green"
        }
      ]
    },
    {
      "station": "110kV 仁佳光伏站",
      "planType": "临时计划",
      "planName": "60",
      "taskCode": "WRJ-RJJC-251105-02",
      "owner": "zxhc",
      "startTime": "2025-11-05 09:42",
      "inspectType": "光伏巡检",
      "targetType": "发电区域",
      "deviceName": "RJ60",
      "status": "已完成",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "回放巡视",
          "type": "green"
        }
      ]
    },
    {
      "station": "110kV 星晨光伏站",
      "planType": "临时计划",
      "planName": "G02第四次",
      "taskCode": "WRJ-XCJC-251104-01",
      "owner": "zxhc",
      "startTime": "2025-11-04 15:10",
      "inspectType": "光伏巡检",
      "targetType": "发电区域",
      "deviceName": "G02",
      "status": "处理中",
      "actions": [
        {
          "label": "查看",
          "type": "blue"
        },
        {
          "label": "终止理由",
          "type": "gold"
        }
      ]
    },
    {
      "station": "格尔木储能站",
      "planType": "专项计划",
      "planName": "升压区热斑复核",
      "taskCode": "WRJ-CNJC-251105-08",
      "owner": "李强",
      "startTime": "2025-11-05 17:08",
      "inspectType": "热成像巡检",
      "targetType": "升压设备",
      "deviceName": "主变 T1",
      "status": "告警"
    }
  ],
  "insights": [
    {
      "title": "结果分布",
      "subtitle": "任务执行统计",
      "items": [
        {
          "label": "正常闭环",
          "value": "24 项",
          "text": "绝大多数任务已完成结果归档。"
        },
        {
          "label": "待复核",
          "value": "5 项",
          "text": "集中在遮挡、热斑和通讯质量波动。"
        }
      ]
    },
    {
      "title": "重点设备",
      "subtitle": "高频巡视对象",
      "items": [
        {
          "label": "主变压器",
          "value": "7 次",
          "text": "主要关注套管温升和接头发热。"
        },
        {
          "label": "逆变器方阵",
          "value": "18 次",
          "text": "结合图像与热成像双判定。"
        }
      ]
    },
    {
      "title": "链路状态",
      "subtitle": "空地协同监测",
      "items": [
        {
          "label": "平均时延",
          "value": "82 ms",
          "text": "远程巡视链路稳定。"
        },
        {
          "label": "丢包率",
          "value": "0.7%",
          "text": "处于可接受范围。"
        }
      ]
    }
  ],
  "detailTitle": "巡视任务详情"
};
export default {
  name: 'SmartInspectionUavInspectionInspectionTaskPage',
  components: { PortalTablePage },
  data() { return { page }; }
};
</script>

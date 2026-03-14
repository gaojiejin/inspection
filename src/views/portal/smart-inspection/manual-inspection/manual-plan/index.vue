<template>
  <inspection-plan-board
    :station-options="stationOptions"
    :plan-type-options="planTypeOptions"
    :owner-options="ownerOptions"
    :inspect-type-options="inspectTypeOptions"
    :execute-cycle-options="executeCycleOptions"
    :initial-rows="rows"
    detail-title="人工巡视计划详情"
  />
</template>

<script>
import InspectionPlanBoard from '@/components/portal/pages/InspectionPlanBoard.vue';

const rows = [
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '临时计划', planName: '白班01', owner: '韩江', inspectType: '人工巡视', executeCycle: '定时执行', patrolTime: '2025-11-06 08:00', actionMode: 'default' },
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '临时计划', planName: '白班02', owner: '韩江', inspectType: '人工巡视', executeCycle: '定时执行', patrolTime: '2025-11-05 13:30', actionMode: 'default' },
  { company: '共和区域公司', stationName: '110kV共和光伏站', planType: '周计划', planName: '夜班复核', owner: '陈超', inspectType: '人工巡视', executeCycle: '每日执行', patrolTime: '2025-11-05 20:00', actionMode: 'simple' },
  { company: '共和区域公司', stationName: '110kV共和光伏站', planType: '临时计划', planName: '围栏检查', owner: '陈超', inspectType: '人工巡视', executeCycle: '定时执行', patrolTime: '2025-11-05 16:00', actionMode: 'simple' },
  { company: '格尔木储能站', stationName: '格尔木储能站', planType: '专项计划', planName: '夜间安全检查', owner: '王璐', inspectType: '人工巡视', executeCycle: '按需执行', patrolTime: '2025-11-04 21:15', actionMode: 'terminated', stopReason: '现场临时检修占道，原巡视计划已终止。' },
  { company: '青海区域公司', stationName: '110kV宇明光伏站', planType: '日计划', planName: '晨检', owner: '韩江', inspectType: '人工巡视', executeCycle: '每日执行', patrolTime: '2025-11-04 08:20', actionMode: 'simple' },
  { company: '共和区域公司', stationName: '110kV共和光伏站', planType: '月计划', planName: '组件区全检', owner: '陈超', inspectType: '人工巡视', executeCycle: '每日执行', patrolTime: '2025-11-04 09:40', actionMode: 'simple' },
  { company: '格尔木储能站', stationName: '格尔木储能站', planType: '专项计划', planName: '主变区测温', owner: '王璐', inspectType: '热成像巡检', executeCycle: '按需执行', patrolTime: '2025-11-03 18:10', actionMode: 'simple' },
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '临时计划', planName: '围栏复勘', owner: '韩江', inspectType: '人工巡视', executeCycle: '定时执行', patrolTime: '2025-11-03 14:35', actionMode: 'simple' },
  { company: '共和区域公司', stationName: '110kV共和光伏站', planType: '周计划', planName: '夜巡预排', owner: '陈超', inspectType: '人工巡视', executeCycle: '每日执行', patrolTime: '2025-11-03 08:30', actionMode: 'default' }
];

export default {
  name: 'SmartInspectionManualInspectionManualPlanPage',
  components: {
    InspectionPlanBoard
  },
  data() {
    return {
      stationOptions: ['青海区域公司', '共和区域公司', '格尔木储能站'],
      planTypeOptions: ['临时计划', '日计划', '周计划', '月计划', '专项计划'],
      ownerOptions: ['韩江', '陈超', '王璐', '李雪'],
      inspectTypeOptions: ['人工巡视', '热成像巡检'],
      executeCycleOptions: ['定时执行', '每日执行', '按需执行'],
      rows
    };
  }
};
</script>

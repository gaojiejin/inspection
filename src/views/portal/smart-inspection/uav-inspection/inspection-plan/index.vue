<template>
  <inspection-plan-board
    :station-options="stationOptions"
    :plan-type-options="planTypeOptions"
    :owner-options="ownerOptions"
    :inspect-type-options="inspectTypeOptions"
    :execute-cycle-options="executeCycleOptions"
    :initial-rows="rows"
    detail-title="无人机巡视计划详情"
  />
</template>

<script>
import InspectionPlanBoard from '@/components/portal/pages/InspectionPlanBoard.vue';

const rows = [
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '临时计划', planName: 'RJ72-75', owner: 'zxhc', inspectType: '光伏巡检', executeCycle: '定时执行', patrolTime: '2025-11-06 08:00', actionMode: 'default' },
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '临时计划', planName: '66-71', owner: 'zxhc', inspectType: '光伏巡检', executeCycle: '定时执行', patrolTime: '2025-11-05 12:00', actionMode: 'default' },
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '临时计划', planName: '60', owner: 'zxhc', inspectType: '光伏巡检', executeCycle: '定时执行', patrolTime: '2025-11-05 11:12', actionMode: 'simple' },
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '临时计划', planName: '60-65', owner: 'zxhc', inspectType: '光伏巡检', executeCycle: '定时执行', patrolTime: '2025-11-05 08:00', actionMode: 'simple' },
  { company: '青海区域公司', stationName: '110kV星晨光伏站', planType: '临时计划', planName: 'G02第四次', owner: 'zxhc', inspectType: '光伏巡检', executeCycle: '定时执行', patrolTime: '2025-11-04 17:24', actionMode: 'terminated', stopReason: '风速超限，任务已人工终止并转入次日补飞。' },
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '临时计划', planName: '57-59', owner: 'zxhc', inspectType: '光伏巡检', executeCycle: '定时执行', patrolTime: '2025-11-04 16:44', actionMode: 'simple' },
  { company: '青海区域公司', stationName: '110kV星晨光伏站', planType: '临时计划', planName: 'G02第三次', owner: 'zxhc', inspectType: '光伏巡检', executeCycle: '定时执行', patrolTime: '2025-11-04 16:43', actionMode: 'simple' },
  { company: '青海区域公司', stationName: '110kV宇明光伏站', planType: '临时计划', planName: '01', owner: 'zxhc', inspectType: '光伏巡检', executeCycle: '定时执行', patrolTime: '2025-11-04 14:49', actionMode: 'simple' },
  { company: '青海区域公司', stationName: '110kV星晨光伏站', planType: '临时计划', planName: 'G02再飞', owner: 'zxhc', inspectType: '光伏巡检', executeCycle: '定时执行', patrolTime: '2025-11-04 13:19', actionMode: 'simple' },
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '临时计划', planName: '51-56', owner: 'zxhc', inspectType: '光伏巡检', executeCycle: '定时执行', patrolTime: '2025-11-04 12:00', actionMode: 'simple' },
  { company: '共和区域公司', stationName: '110kV共和光伏站', planType: '周计划', planName: '08-12', owner: '王维', inspectType: '光伏巡检', executeCycle: '定时执行', patrolTime: '2025-11-03 18:30', actionMode: 'default' },
  { company: '格尔木储能站', stationName: '格尔木储能站', planType: '专项计划', planName: '主变热斑复核', owner: '李强', inspectType: '热成像巡检', executeCycle: '按需执行', patrolTime: '2025-11-03 09:15', actionMode: 'terminated', stopReason: '现场链路异常，已中断任务并重新下发。' }
];

export default {
  name: 'SmartInspectionUavInspectionInspectionPlanPage',
  components: {
    InspectionPlanBoard
  },
  data() {
    return {
      stationOptions: ['青海区域公司', '共和区域公司', '格尔木储能站'],
      planTypeOptions: ['临时计划', '日计划', '周计划', '月计划', '专项计划'],
      ownerOptions: ['zxhc', '王维', '李强', '张旭晨'],
      inspectTypeOptions: ['光伏巡检', '热成像巡检'],
      executeCycleOptions: ['定时执行', '每日执行', '按需执行'],
      rows
    };
  }
};
</script>

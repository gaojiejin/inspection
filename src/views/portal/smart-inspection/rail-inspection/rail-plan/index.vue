<template>
  <inspection-plan-board
    :station-options="stationOptions"
    :plan-type-options="planTypeOptions"
    :owner-options="ownerOptions"
    :inspect-type-options="inspectTypeOptions"
    :execute-cycle-options="executeCycleOptions"
    :initial-rows="rows"
    detail-title="轨道机器人巡视计划详情"
  />
</template>

<script>
import InspectionPlanBoard from '@/components/portal/pages/InspectionPlanBoard.vue';

const rows = [
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '临时计划', planName: '轨道线1晨检', owner: '周凯', inspectType: '轨道巡检', executeCycle: '定时执行', patrolTime: '2025-11-06 08:00', actionMode: 'default' },
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '周计划', planName: '逆变器室巡检', owner: '周凯', inspectType: '轨道巡检', executeCycle: '每日执行', patrolTime: '2025-11-05 14:00', actionMode: 'default' },
  { company: '共和区域公司', stationName: '110kV共和光伏站', planType: '临时计划', planName: '轨道线2复核', owner: '孙涛', inspectType: '轨道巡检', executeCycle: '定时执行', patrolTime: '2025-11-05 11:30', actionMode: 'simple' },
  { company: '共和区域公司', stationName: '110kV共和光伏站', planType: '月计划', planName: '点位全检', owner: '孙涛', inspectType: '轨道巡检', executeCycle: '每日执行', patrolTime: '2025-11-05 09:00', actionMode: 'simple' },
  { company: '格尔木储能站', stationName: '格尔木储能站', planType: '专项计划', planName: '储能走廊热像', owner: '何俊', inspectType: '热成像巡检', executeCycle: '按需执行', patrolTime: '2025-11-04 19:20', actionMode: 'terminated', stopReason: '轨道段临时占用，计划已终止并改期执行。' },
  { company: '青海区域公司', stationName: '110kV宇明光伏站', planType: '日计划', planName: '轨道线1午巡', owner: '周凯', inspectType: '轨道巡检', executeCycle: '每日执行', patrolTime: '2025-11-04 12:00', actionMode: 'simple' },
  { company: '共和区域公司', stationName: '110kV共和光伏站', planType: '周计划', planName: '组串区域采图', owner: '孙涛', inspectType: '轨道巡检', executeCycle: '每日执行', patrolTime: '2025-11-04 10:40', actionMode: 'simple' },
  { company: '格尔木储能站', stationName: '格尔木储能站', planType: '专项计划', planName: '主变测温', owner: '何俊', inspectType: '热成像巡检', executeCycle: '按需执行', patrolTime: '2025-11-04 08:20', actionMode: 'simple' },
  { company: '青海区域公司', stationName: '110kV仁佳光伏站', planType: '临时计划', planName: '点位补检', owner: '周凯', inspectType: '轨道巡检', executeCycle: '定时执行', patrolTime: '2025-11-03 16:15', actionMode: 'simple' },
  { company: '共和区域公司', stationName: '110kV共和光伏站', planType: '月计划', planName: '轨道全段复核', owner: '孙涛', inspectType: '轨道巡检', executeCycle: '每日执行', patrolTime: '2025-11-03 08:00', actionMode: 'default' }
];

export default {
  name: 'SmartInspectionRailInspectionRailPlanPage',
  components: {
    InspectionPlanBoard
  },
  data() {
    return {
      stationOptions: ['青海区域公司', '共和区域公司', '格尔木储能站'],
      planTypeOptions: ['临时计划', '日计划', '周计划', '月计划', '专项计划'],
      ownerOptions: ['周凯', '孙涛', '何俊', '王洋'],
      inspectTypeOptions: ['轨道巡检', '热成像巡检'],
      executeCycleOptions: ['定时执行', '每日执行', '按需执行'],
      rows
    };
  }
};
</script>

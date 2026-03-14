<template>
  <inspection-plan-board
    :station-options="stationOptions"
    :plan-type-options="planTypeOptions"
    :owner-options="ownerOptions"
    :inspect-type-options="inspectTypeOptions"
    :execute-cycle-options="executeCycleOptions"
    :initial-rows="rows"
    detail-title="四足机器狗巡视计划详情"
  />
</template>

<script>
import InspectionPlanBoard from '@/components/portal/pages/InspectionPlanBoard.vue';

const rows = [
  { company: '青海区域公司', stationName: '德令哈升压站', planType: '临时计划', planName: '夜巡01', owner: '李强', inspectType: '机器狗巡检', executeCycle: '定时执行', patrolTime: '2025-11-06 20:30', actionMode: 'default' },
  { company: '青海区域公司', stationName: '德令哈升压站', planType: '临时计划', planName: '主控楼通道', owner: '李强', inspectType: '机器狗巡检', executeCycle: '定时执行', patrolTime: '2025-11-06 18:10', actionMode: 'default' },
  { company: '青海区域公司', stationName: '格尔木储能站', planType: '周计划', planName: '储能仓热像', owner: '王博', inspectType: '热成像巡检', executeCycle: '每日执行', patrolTime: '2025-11-05 21:00', actionMode: 'simple' },
  { company: '德令哈升压站', stationName: '德令哈升压站', planType: '临时计划', planName: '围栏复核', owner: '王博', inspectType: '机器狗巡检', executeCycle: '定时执行', patrolTime: '2025-11-05 16:30', actionMode: 'simple' },
  { company: '格尔木储能站', stationName: '格尔木储能站', planType: '专项计划', planName: '电缆夹层检查', owner: '刘超', inspectType: '机器狗巡检', executeCycle: '按需执行', patrolTime: '2025-11-05 14:20', actionMode: 'terminated', stopReason: '现场门禁未联动完成，计划已终止后重新排程。' },
  { company: '青海区域公司', stationName: '共和运维站', planType: '日计划', planName: '设备间晨检', owner: '李强', inspectType: '机器狗巡检', executeCycle: '每日执行', patrolTime: '2025-11-05 09:30', actionMode: 'simple' },
  { company: '德令哈升压站', stationName: '德令哈升压站', planType: '周计划', planName: '夜巡二次核查', owner: '王博', inspectType: '机器狗巡检', executeCycle: '每日执行', patrolTime: '2025-11-04 20:10', actionMode: 'simple' },
  { company: '格尔木储能站', stationName: '格尔木储能站', planType: '专项计划', planName: '消防通道复核', owner: '刘超', inspectType: '机器狗巡检', executeCycle: '按需执行', patrolTime: '2025-11-04 17:42', actionMode: 'simple' },
  { company: '青海区域公司', stationName: '共和运维站', planType: '临时计划', planName: '夜间补巡', owner: '李强', inspectType: '热成像巡检', executeCycle: '定时执行', patrolTime: '2025-11-04 13:15', actionMode: 'simple' },
  { company: '德令哈升压站', stationName: '德令哈升压站', planType: '月计划', planName: '厂房全覆盖', owner: '王博', inspectType: '机器狗巡检', executeCycle: '每日执行', patrolTime: '2025-11-04 08:00', actionMode: 'default' }
];

export default {
  name: 'SmartInspectionQuadrupedInspectionQuadrupedPlanPage',
  components: {
    InspectionPlanBoard
  },
  data() {
    return {
      stationOptions: ['青海区域公司', '德令哈升压站', '格尔木储能站'],
      planTypeOptions: ['临时计划', '日计划', '周计划', '月计划', '专项计划'],
      ownerOptions: ['李强', '王博', '刘超', '陈琦'],
      inspectTypeOptions: ['机器狗巡检', '热成像巡检'],
      executeCycleOptions: ['定时执行', '每日执行', '按需执行'],
      rows
    };
  }
};
</script>

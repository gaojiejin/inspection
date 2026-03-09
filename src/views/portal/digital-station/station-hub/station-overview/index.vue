<template>
  <div class="portal-page">
    <portal-page-header
      badge="数字场站"
      title="场站态势"
      subtitle="按录屏中的数字场站界面，还原场站模型、运行摘要和巡视联动信息。"
    >
      <template #actions>
        <button type="button" class="portal-btn portal-btn--primary">场站切换</button>
        <button type="button" class="portal-btn portal-btn--flat">三维联动</button>
      </template>
    </portal-page-header>

    <portal-metric-grid :items="metrics" />

    <div class="portal-grid-2">
      <portal-panel title="三维场站态势" subtitle="升压站、储能仓和巡视路线一体化展示">
        <portal-map-stage variant="station" :markers="stationMarkers" />
      </portal-panel>

      <div class="portal-stack">
        <portal-panel title="运行摘要" subtitle="关键指标总览">
          <div class="portal-info-list">
            <article v-for="item in overviewItems" :key="item.label" class="portal-info-item">
              <div class="portal-info-item__head">
                <span class="portal-info-item__label">{{ item.label }}</span>
                <portal-status-tag :text="item.value" :type="item.type" />
              </div>
              <p class="portal-info-item__text">{{ item.text }}</p>
            </article>
          </div>
        </portal-panel>

        <portal-panel title="巡视执行进度" subtitle="今日多机器人协同作业">
          <div class="portal-progress">
            <div v-for="item in progressItems" :key="item.label" class="portal-progress__item">
              <div class="portal-progress__row">
                <span>{{ item.label }}</span>
                <strong>{{ item.value }}%</strong>
              </div>
              <div class="portal-progress__track">
                <div class="portal-progress__bar" :style="{ width: item.value + '%' }"></div>
              </div>
            </div>
          </div>
        </portal-panel>
      </div>
    </div>

    <div class="portal-grid-3">
      <portal-panel title="设备状态分布" subtitle="重点设备在线与健康状态">
        <div class="portal-rank-list">
          <article v-for="item in deviceRanks" :key="item.label" class="portal-rank-item">
            <div class="portal-rank-item__head">
              <span class="portal-rank-item__label">{{ item.label }}</span>
              <span class="portal-rank-item__value">{{ item.value }}</span>
            </div>
            <p class="portal-rank-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>

      <portal-panel title="今日作业" subtitle="计划、任务与工单协同">
        <div class="portal-timeline-list">
          <article v-for="item in timeline" :key="item.time + item.title" class="portal-timeline-item">
            <div class="portal-timeline-item__head">
              <span class="portal-timeline-item__label">{{ item.title }}</span>
              <span class="portal-timeline-item__value">{{ item.time }}</span>
            </div>
            <p class="portal-timeline-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>

      <portal-panel title="值守提示" subtitle="场站运行关注点">
        <div class="portal-info-list">
          <article v-for="item in notices" :key="item.label" class="portal-info-item">
            <div class="portal-info-item__head">
              <span class="portal-info-item__label">{{ item.label }}</span>
              <span class="portal-info-item__value">{{ item.value }}</span>
            </div>
            <p class="portal-info-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>
    </div>
  </div>
</template>

<script>
import PortalMapStage from '@/components/portal/common/PortalMapStage.vue';
import PortalMetricGrid from '@/components/portal/common/PortalMetricGrid.vue';
import PortalPageHeader from '@/components/portal/common/PortalPageHeader.vue';
import PortalPanel from '@/components/portal/common/PortalPanel.vue';
import PortalStatusTag from '@/components/portal/common/PortalStatusTag.vue';

export default {
  name: 'DigitalStationStationHubStationOverviewPage',
  components: {
    PortalMapStage,
    PortalMetricGrid,
    PortalPageHeader,
    PortalPanel,
    PortalStatusTag
  },
  data() {
    return {
      metrics: [
        { label: '在线设备', value: '1247', unit: '台', meta: '主设备在线率 99.2%' },
        { label: '今日巡视', value: '38', unit: '次', meta: '无人机 16 次 / 地面 22 次' },
        { label: '当前告警', value: '5', unit: '条', meta: '紧急 1 条' },
        { label: '工单处理中', value: '8', unit: '张', meta: '现场作业 5 张' }
      ],
      stationMarkers: [
        { name: '升压区', left: '28%', top: '40%' },
        { name: '储能仓', left: '56%', top: '48%' },
        { name: '机库', left: '70%', top: '28%' },
        { name: '主控楼', left: '38%', top: '62%' }
      ],
      overviewItems: [
        { label: '主变 T1', value: '温升告警', type: 'warning', text: '套管温差高于阈值 8.6℃，已联动无人机复核。' },
        { label: '储能仓 B 区', value: '运行正常', type: 'success', text: '烟感、温湿度和门禁状态稳定。' },
        { label: '巡视链路', value: '低时延', type: 'info', text: '空地协同平均时延 82ms，可满足远程巡视。' }
      ],
      progressItems: [
        { label: '无人机巡视', value: 84 },
        { label: '机器狗巡视', value: 91 },
        { label: '轨道巡视', value: 88 },
        { label: '人工巡视', value: 79 }
      ],
      deviceRanks: [
        { label: '逆变器方阵', value: '632 台', text: '当前在线 627 台，5 台已纳入复核计划。' },
        { label: '储能单元', value: '84 套', text: '全部接入 BMS，运行状态稳定。' },
        { label: '门禁与安防', value: '126 套', text: '边缘门禁 2 套通信异常。' }
      ],
      timeline: [
        { title: '主变热斑专项复核', time: '09:48', text: '无人机任务已完成，结果自动回传告警中心。' },
        { title: '储能仓夜巡计划发布', time: '11:20', text: '机器狗夜巡路线已下发，等待机库准备完成。' },
        { title: '围栏门禁整改工单', time: '14:30', text: '运维班组已接单，计划 17:30 前闭环。' }
      ],
      notices: [
        { label: '气象提示', value: '风速 3 级', text: '未来两小时适合执行空中巡视。' },
        { label: '充电策略', value: '正常', text: '机库与地面机器人充电计划无冲突。' },
        { label: '值守班组', value: '夜巡班 A', text: '20:00 开始执行主控楼与储能仓联合巡视。' }
      ]
    };
  }
};
</script>

<style scoped>
.portal-stack {
  display: grid;
  gap: 18px;
}
</style>

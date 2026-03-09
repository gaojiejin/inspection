<template>
  <div class="portal-page">
    <portal-page-header
      badge="实时巡视"
      title="实时监看"
      subtitle="参考录屏中的多路视频联看页，还原视频墙、任务摘要和实时状态。"
    >
      <template #actions>
        <button type="button" class="portal-btn portal-btn--primary">开启轮巡</button>
        <button type="button" class="portal-btn portal-btn--flat">画面编组</button>
      </template>
    </portal-page-header>

    <portal-metric-grid :items="metrics" />

    <div class="portal-grid-2">
      <portal-panel title="实时视频墙" subtitle="无人机、地面机器人与固定点位联合监看">
        <portal-video-wall :items="videoItems" />
      </portal-panel>

      <div class="portal-stack">
        <portal-panel title="当前任务" subtitle="正在执行的巡视计划">
          <div class="portal-info-list">
            <article v-for="item in taskItems" :key="item.label" class="portal-info-item">
              <div class="portal-info-item__head">
                <span class="portal-info-item__label">{{ item.label }}</span>
                <span class="portal-info-item__value">{{ item.value }}</span>
              </div>
              <p class="portal-info-item__text">{{ item.text }}</p>
            </article>
          </div>
        </portal-panel>

        <portal-panel title="信号与回传" subtitle="链路质量趋势">
          <portal-mini-chart value="97%" legend="实时视频回传成功率" :points="[72, 78, 81, 84, 88, 91, 97]" />
        </portal-panel>
      </div>
    </div>

    <div class="portal-grid-3">
      <portal-panel title="热成像关注" subtitle="当前高热区域摘要">
        <div class="portal-heatstrip">
          <div v-for="item in heatItems" :key="item.label" class="portal-heatstrip__item">
            <span class="portal-heatstrip__label">{{ item.label }}</span>
            <div class="portal-heatstrip__track">
              <span class="portal-heatstrip__marker" :style="{ left: item.position }"></span>
            </div>
            <span class="portal-heatstrip__value">{{ item.value }}</span>
          </div>
        </div>
      </portal-panel>

      <portal-panel title="监看席位" subtitle="操作与值守状态">
        <div class="portal-rank-list">
          <article v-for="item in seats" :key="item.label" class="portal-rank-item">
            <div class="portal-rank-item__head">
              <span class="portal-rank-item__label">{{ item.label }}</span>
              <portal-status-tag :text="item.value" :type="item.type" />
            </div>
            <p class="portal-rank-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>

      <portal-panel title="联动操作" subtitle="常用处置入口">
        <div class="portal-info-list">
          <article v-for="item in actions" :key="item.label" class="portal-info-item">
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
import PortalMetricGrid from '@/components/portal/common/PortalMetricGrid.vue';
import PortalMiniChart from '@/components/portal/common/PortalMiniChart.vue';
import PortalPageHeader from '@/components/portal/common/PortalPageHeader.vue';
import PortalPanel from '@/components/portal/common/PortalPanel.vue';
import PortalStatusTag from '@/components/portal/common/PortalStatusTag.vue';
import PortalVideoWall from '@/components/portal/common/PortalVideoWall.vue';

export default {
  name: 'SmartInspectionRealtimeInspectionLiveWatchPage',
  components: {
    PortalMetricGrid,
    PortalMiniChart,
    PortalPageHeader,
    PortalPanel,
    PortalStatusTag,
    PortalVideoWall
  },
  data() {
    return {
      metrics: [
        { label: '在线画面', value: '12', unit: '路', meta: '4 路重点画面轮巡' },
        { label: '联看任务', value: '6', unit: '项', meta: '含 2 项热成像复核' },
        { label: '链路稳定度', value: '97', unit: '%', meta: '空地协同状态良好' },
        { label: '值守席位', value: '3', unit: '个', meta: '全部在线' }
      ],
      videoItems: [
        { title: '无人机机头视角', meta: 'UAV-01 / 可见光', location: '青海区域公司北一区', status: '监看中', type: 'info' },
        { title: '储能仓固定摄像机', meta: 'ESS-CAM-08 / 热成像', location: '格尔木储能站 B 区', status: '高热关注', type: 'warning' },
        { title: '机器狗随行镜头', meta: 'DOG-02 / 双光云台', location: '主控楼一层通道', status: '巡检中', type: 'success' },
        { title: '轨道机器人点位', meta: 'RAIL-01 / 定点位', location: '逆变器室点位 INV-06', status: '待复核', type: 'warning' }
      ],
      taskItems: [
        { label: '执行计划', value: '主变热斑专项复核', text: '无人机与固定热视频正在联合校验主变套管温差。' },
        { label: '关注对象', value: '主变 T1 / 储能仓 B 区', text: '当前画面已自动锁定到异常设备周边。' },
        { label: '值守班组', value: '夜巡班 A', text: '已收到远程巡视通知，可随时切换人工接管。' }
      ],
      heatItems: [
        { label: '主变套管 A 相', value: '82℃', position: '74%' },
        { label: '储能仓 B08', value: '66℃', position: '58%' },
        { label: '逆变器 INV-06', value: '71℃', position: '64%' }
      ],
      seats: [
        { label: '监看席位 1', value: '在线', type: 'success', text: '负责无人机画面与大范围巡视联看。' },
        { label: '监看席位 2', value: '在线', type: 'success', text: '负责储能仓热视频与门禁联控。' },
        { label: '应急席位', value: '待命', type: 'info', text: '需要时可切入远程接管。' }
      ],
      actions: [
        { label: '一键转工单', value: '已配置', text: '高等级告警可直接发起工单。' },
        { label: '画面回放', value: '随时可用', text: '支持当前画面快速跳转到回放中心。' },
        { label: '语音广播', value: '可联动', text: '现场异常时可直接联动站内广播。' }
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

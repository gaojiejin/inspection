<template>
  <div class="portal-page">
    <portal-page-header
      badge="数字场站"
      title="设备分布"
      subtitle="参考录屏中的空间分布页，突出设备接入、区域热度和链路状态。"
    >
      <template #actions>
        <button type="button" class="portal-btn portal-btn--primary">设备筛选</button>
        <button type="button" class="portal-btn portal-btn--flat">地图联动</button>
      </template>
    </portal-page-header>

    <portal-metric-grid :items="metrics" />

    <div class="portal-grid-2">
      <portal-panel title="区域设备分布" subtitle="跨场站设备接入概览与热点区域">
        <portal-map-stage variant="earth" :markers="markers" />
      </portal-panel>

      <div class="portal-stack">
        <portal-panel title="设备接入趋势" subtitle="近 7 日设备接入与稳定性">
          <portal-mini-chart value="1,286" legend="当前接入设备总量" :points="[820, 910, 976, 1032, 1138, 1206, 1286]" />
        </portal-panel>

        <portal-panel title="类型占比" subtitle="重点设备分布结构">
          <div class="portal-progress">
            <div v-for="item in categoryProgress" :key="item.label" class="portal-progress__item">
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
      <portal-panel title="设备台账快照" subtitle="重点设备近期状态">
        <el-table :data="ledgerRows" class="portal-dark-table" style="width: 100%;" empty-text="暂无数据">
          <el-table-column prop="deviceName" label="设备名称" min-width="120" />
          <el-table-column prop="station" label="场站" min-width="120" />
          <el-table-column prop="status" label="状态" min-width="100">
            <template slot-scope="scope">
              <portal-status-tag :text="scope.row.status" :type="scope.row.type" />
            </template>
          </el-table-column>
        </el-table>
      </portal-panel>

      <portal-panel title="链路健康" subtitle="站内边缘接入状态">
        <div class="portal-info-list">
          <article v-for="item in links" :key="item.label" class="portal-info-item">
            <div class="portal-info-item__head">
              <span class="portal-info-item__label">{{ item.label }}</span>
              <span class="portal-info-item__value">{{ item.value }}</span>
            </div>
            <p class="portal-info-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>

      <portal-panel title="维护关注" subtitle="需要优先关注的区域">
        <div class="portal-rank-list">
          <article v-for="item in focusAreas" :key="item.label" class="portal-rank-item">
            <div class="portal-rank-item__head">
              <span class="portal-rank-item__label">{{ item.label }}</span>
              <span class="portal-rank-item__value">{{ item.value }}</span>
            </div>
            <p class="portal-rank-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>
    </div>
  </div>
</template>

<script>
import PortalMapStage from '@/components/portal/common/PortalMapStage.vue';
import PortalMetricGrid from '@/components/portal/common/PortalMetricGrid.vue';
import PortalMiniChart from '@/components/portal/common/PortalMiniChart.vue';
import PortalPageHeader from '@/components/portal/common/PortalPageHeader.vue';
import PortalPanel from '@/components/portal/common/PortalPanel.vue';
import PortalStatusTag from '@/components/portal/common/PortalStatusTag.vue';

export default {
  name: 'DigitalStationStationHubStationDevicesPage',
  components: {
    PortalMapStage,
    PortalMetricGrid,
    PortalMiniChart,
    PortalPageHeader,
    PortalPanel,
    PortalStatusTag
  },
  data() {
    return {
      metrics: [
        { label: '接入场站', value: '12', unit: '座', meta: '覆盖光伏、储能和升压站' },
        { label: '区域热点', value: '4', unit: '处', meta: '需重点监测' },
        { label: '边缘网关', value: '28', unit: '台', meta: '在线率 96%' },
        { label: '感知点位', value: '468', unit: '个', meta: '视频/门禁/传感器' }
      ],
      markers: [
        { name: '青海区域公司', left: '34%', top: '34%' },
        { name: '德令哈升压站', left: '54%', top: '46%' },
        { name: '格尔木储能站', left: '42%', top: '62%' },
        { name: '共和光伏一站', left: '64%', top: '30%' }
      ],
      categoryProgress: [
        { label: '逆变器与电气设备', value: 54 },
        { label: '储能与消防设备', value: 21 },
        { label: '安防与门禁设备', value: 15 },
        { label: '网络与边缘设备', value: 10 }
      ],
      ledgerRows: [
        { deviceName: '主变 T1', station: '格尔木储能站', status: '告警', type: 'warning' },
        { deviceName: '逆变器 INV-09', station: '青海区域公司', status: '在线', type: 'success' },
        { deviceName: '门禁 Gate-02', station: '德令哈升压站', status: '离线', type: 'danger' }
      ],
      links: [
        { label: '骨干链路', value: '稳定', text: '跨场站专线延时维持在 18ms 以内。' },
        { label: '边缘节点', value: '2 异常', text: '门禁网关与一台图像边缘盒需要复位。' },
        { label: '视频回传', value: '97%', text: '高峰时段仍保持较高成功率。' }
      ],
      focusAreas: [
        { label: '格尔木储能站', value: '高', text: '储能仓 B 区与主变区同时存在高关注事件。' },
        { label: '德令哈升压站', value: '中', text: '边缘门禁链路稳定性略有波动。' },
        { label: '共和光伏一站', value: '低', text: '当前设备接入状态整体平稳。' }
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

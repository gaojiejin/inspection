<template>
  <div class="portal-page">
    <portal-page-header
      badge="智能识别"
      title="缺陷识别"
      subtitle="参照录屏中的识别分析页，组合趋势图、热像关注和识别结果表。"
    >
      <template #actions>
        <button type="button" class="portal-btn portal-btn--primary">开始识别</button>
        <button type="button" class="portal-btn portal-btn--flat">样本管理</button>
      </template>
    </portal-page-header>

    <portal-metric-grid :items="metrics" />

    <div class="portal-grid-2">
      <portal-panel title="识别趋势" subtitle="近 7 日缺陷命中数量与闭环情况">
        <portal-mini-chart value="36" legend="今日识别缺陷总数" :points="[12, 16, 18, 24, 26, 31, 36]" />
      </portal-panel>

      <portal-panel title="热像关注区" subtitle="高热目标与风险阈值">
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
    </div>

    <div class="portal-grid-3">
      <portal-panel title="识别类别" subtitle="高频缺陷类型">
        <div class="portal-rank-list">
          <article v-for="item in categories" :key="item.label" class="portal-rank-item">
            <div class="portal-rank-item__head">
              <span class="portal-rank-item__label">{{ item.label }}</span>
              <span class="portal-rank-item__value">{{ item.value }}</span>
            </div>
            <p class="portal-rank-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>

      <portal-panel title="模型命中质量" subtitle="误报与复核情况">
        <div class="portal-info-list">
          <article v-for="item in modelItems" :key="item.label" class="portal-info-item">
            <div class="portal-info-item__head">
              <span class="portal-info-item__label">{{ item.label }}</span>
              <span class="portal-info-item__value">{{ item.value }}</span>
            </div>
            <p class="portal-info-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>

      <portal-panel title="闭环状态" subtitle="识别结果后续处理">
        <div class="portal-info-list">
          <article v-for="item in closeLoop" :key="item.label" class="portal-info-item">
            <div class="portal-info-item__head">
              <span class="portal-info-item__label">{{ item.label }}</span>
              <portal-status-tag :text="item.value" :type="item.type" />
            </div>
            <p class="portal-info-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>
    </div>

    <portal-panel title="最近识别结果" subtitle="与巡视任务、告警和工单联动的缺陷明细">
      <el-table :data="rows" class="portal-dark-table" style="width: 100%;" empty-text="暂无数据">
        <el-table-column type="index" label="序号" width="64" />
        <el-table-column prop="source" label="来源任务" min-width="170" />
        <el-table-column prop="target" label="目标设备" min-width="140" />
        <el-table-column prop="defect" label="识别类型" min-width="120" />
        <el-table-column prop="score" label="置信度" min-width="100" />
        <el-table-column prop="time" label="识别时间" min-width="150" />
        <el-table-column prop="status" label="状态" min-width="100">
          <template slot-scope="scope">
            <portal-status-tag :text="scope.row.status" :type="scope.row.type" />
          </template>
        </el-table-column>
      </el-table>
    </portal-panel>
  </div>
</template>

<script>
import PortalMetricGrid from '@/components/portal/common/PortalMetricGrid.vue';
import PortalMiniChart from '@/components/portal/common/PortalMiniChart.vue';
import PortalPageHeader from '@/components/portal/common/PortalPageHeader.vue';
import PortalPanel from '@/components/portal/common/PortalPanel.vue';
import PortalStatusTag from '@/components/portal/common/PortalStatusTag.vue';

export default {
  name: 'SmartRecognitionImageRecognitionDefectRecognitionPage',
  components: {
    PortalMetricGrid,
    PortalMiniChart,
    PortalPageHeader,
    PortalPanel,
    PortalStatusTag
  },
  data() {
    return {
      metrics: [
        { label: '今日识别', value: '36', unit: '项', meta: '热像类 12 项' },
        { label: '已复核', value: '24', unit: '项', meta: '闭环率 67%' },
        { label: '模型准确率', value: '93', unit: '%', meta: '近 7 日均值' },
        { label: '待标注样本', value: '8', unit: '组', meta: '可用于模型复训' }
      ],
      heatItems: [
        { label: '主变套管 A 相', value: '82℃', position: '74%' },
        { label: '储能簇 B08', value: '66℃', position: '58%' },
        { label: '逆变器 INV-06', value: '71℃', position: '64%' }
      ],
      categories: [
        { label: '温升异常', value: '12 项', text: '主要集中在主变、逆变器和储能仓。' },
        { label: '遮挡积灰', value: '9 项', text: '多发生在组件方阵与支架边缘。' },
        { label: '门禁状态异常', value: '5 项', text: '与人工巡视和告警中心联动。' }
      ],
      modelItems: [
        { label: '误报样本', value: '3 组', text: '已送入模型复训队列。' },
        { label: '复核通过率', value: '89%', text: '人工复核后准确率继续提升。' },
        { label: '双模一致性', value: '91%', text: '可见光与热像联合判断稳定。' }
      ],
      closeLoop: [
        { label: '已转工单', value: '8 项', type: 'warning', text: '高风险识别自动转为工单。' },
        { label: '已归档', value: '15 项', type: 'success', text: '现场复核完成并存档。' },
        { label: '待确认', value: '13 项', type: 'info', text: '等待运维或巡视班组确认。' }
      ],
      rows: [
        { source: 'WRJ-CNJC-251105-08', target: '主变 T1', defect: '温升异常', score: '98.2%', time: '2025-11-05 17:08', status: '已转工单', type: 'warning' },
        { source: 'DOG-TS-251105-02', target: '储能簇 B08', defect: '温升异常', score: '95.4%', time: '2025-11-05 09:16', status: '待确认', type: 'info' },
        { source: 'RAIL-TS-251105-02', target: 'INV-06', defect: '接头过热', score: '92.7%', time: '2025-11-05 11:24', status: '已归档', type: 'success' }
      ]
    };
  }
};
</script>

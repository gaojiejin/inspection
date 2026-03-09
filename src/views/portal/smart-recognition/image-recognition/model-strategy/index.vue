<template>
  <div class="portal-page">
    <portal-page-header
      badge="智能识别"
      title="模型策略"
      subtitle="按录屏里的策略分析页，展示模型版本、策略分层和样本治理。"
    >
      <template #actions>
        <button type="button" class="portal-btn portal-btn--primary">发布策略</button>
        <button type="button" class="portal-btn portal-btn--flat">版本切换</button>
      </template>
    </portal-page-header>

    <portal-metric-grid :items="metrics" />

    <div class="portal-grid-2">
      <portal-panel title="策略命中趋势" subtitle="近 7 日策略执行效果">
        <portal-mini-chart value="91%" legend="综合命中率" :points="[68, 74, 76, 82, 85, 88, 91]" />
      </portal-panel>

      <portal-panel title="模型版本" subtitle="当前线上模型与样本状态">
        <div class="portal-info-list">
          <article v-for="item in modelVersions" :key="item.label" class="portal-info-item">
            <div class="portal-info-item__head">
              <span class="portal-info-item__label">{{ item.label }}</span>
              <portal-status-tag :text="item.value" :type="item.type" />
            </div>
            <p class="portal-info-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>
    </div>

    <div class="portal-grid-3">
      <portal-panel title="策略层级" subtitle="识别策略编排">
        <div class="portal-rank-list">
          <article v-for="item in strategies" :key="item.label" class="portal-rank-item">
            <div class="portal-rank-item__head">
              <span class="portal-rank-item__label">{{ item.label }}</span>
              <span class="portal-rank-item__value">{{ item.value }}</span>
            </div>
            <p class="portal-rank-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>

      <portal-panel title="样本治理" subtitle="复训数据闭环">
        <div class="portal-info-list">
          <article v-for="item in samples" :key="item.label" class="portal-info-item">
            <div class="portal-info-item__head">
              <span class="portal-info-item__label">{{ item.label }}</span>
              <span class="portal-info-item__value">{{ item.value }}</span>
            </div>
            <p class="portal-info-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>

      <portal-panel title="发布节奏" subtitle="策略更新记录">
        <div class="portal-timeline-list">
          <article v-for="item in publishLogs" :key="item.time" class="portal-timeline-item">
            <div class="portal-timeline-item__head">
              <span class="portal-timeline-item__label">{{ item.title }}</span>
              <span class="portal-timeline-item__value">{{ item.time }}</span>
            </div>
            <p class="portal-timeline-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>
    </div>

    <portal-panel title="策略清单" subtitle="线上启用策略与适用范围">
      <el-table :data="rows" class="portal-dark-table" style="width: 100%;" empty-text="暂无数据">
        <el-table-column type="index" label="序号" width="64" />
        <el-table-column prop="name" label="策略名称" min-width="180" />
        <el-table-column prop="scene" label="适用场景" min-width="140" />
        <el-table-column prop="version" label="模型版本" min-width="120" />
        <el-table-column prop="threshold" label="阈值" min-width="100" />
        <el-table-column prop="updatedAt" label="更新时间" min-width="150" />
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
  name: 'SmartRecognitionImageRecognitionModelStrategyPage',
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
        { label: '在线模型', value: '6', unit: '个', meta: '热像模型 2 个' },
        { label: '启用策略', value: '18', unit: '条', meta: '跨多巡视场景复用' },
        { label: '待复训样本', value: '126', unit: '张', meta: '已完成初筛' },
        { label: '最近发布', value: '11-05', unit: '', meta: '本周已发布 2 次' }
      ],
      modelVersions: [
        { label: '热像识别模型', value: 'v3.2.1', type: 'success', text: '当前线上主版本，适用于主变和逆变器热像识别。' },
        { label: '外观缺陷模型', value: 'v2.9.4', type: 'info', text: '用于积灰、遮挡和破损识别。' },
        { label: '待验证模型', value: 'v4.0-beta', type: 'warning', text: '正在灰度评估，尚未全量发布。' }
      ],
      strategies: [
        { label: '热像温升策略', value: '7 条', text: '基于温差、持续帧数和设备类型组合判断。' },
        { label: '外观缺陷策略', value: '6 条', text: '覆盖遮挡、破损、倾斜和异物识别。' },
        { label: '多模联合策略', value: '5 条', text: '结合可见光、热像和告警上下文。' }
      ],
      samples: [
        { label: '已标注样本', value: '2,846 张', text: '覆盖光伏、储能和升压站重点场景。' },
        { label: '误报回流', value: '38 张', text: '本周新增误报样本已进入复训池。' },
        { label: '半监督筛选', value: '开启', text: '系统自动筛选高价值样本。' }
      ],
      publishLogs: [
        { title: '发布热像温升策略 3.2', time: '11-05 09:20', text: '调整主变和逆变器温升阈值。' },
        { title: '外观模型灰度验证', time: '11-04 16:30', text: '新增组件遮挡和门禁状态识别样本。' },
        { title: '策略回滚演练', time: '11-03 11:18', text: '验证异常情况下的快速回退能力。' }
      ],
      rows: [
        { name: '主变热像超温策略', scene: '无人机 / 固定热视频', version: 'v3.2.1', threshold: '8℃', updatedAt: '2025-11-05 09:20', status: '启用', type: 'success' },
        { name: '储能仓温升联合策略', scene: '机器狗 / 固定点位', version: 'v3.2.1', threshold: '6℃', updatedAt: '2025-11-05 08:40', status: '启用', type: 'success' },
        { name: '组件遮挡识别策略', scene: '无人机巡视', version: 'v2.9.4', threshold: '0.72', updatedAt: '2025-11-04 17:10', status: '灰度', type: 'warning' }
      ]
    };
  }
};
</script>

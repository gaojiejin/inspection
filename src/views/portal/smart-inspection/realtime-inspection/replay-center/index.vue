<template>
  <div class="portal-page">
    <portal-page-header
      badge="实时巡视"
      title="记录回放"
      subtitle="还原录屏中的回看页结构，包含主画面、回放片段和事件摘要。"
    >
      <template #actions>
        <button type="button" class="portal-btn portal-btn--primary">开始回放</button>
        <button type="button" class="portal-btn portal-btn--flat">导出片段</button>
      </template>
    </portal-page-header>

    <portal-metric-grid :items="metrics" />

    <div class="portal-grid-2">
      <portal-panel title="主回放画面" subtitle="按任务、时间和设备回看现场记录">
        <div class="replay-stage">
          <div class="replay-stage__screen"></div>
          <div class="replay-stage__scan"></div>
          <div class="replay-stage__meta">
            <span>任务编号：WRJ-CNJC-251105-08</span>
            <span>当前时间：2025-11-05 17:12:36</span>
          </div>
        </div>
        <div class="portal-progress" style="margin-top: 16px;">
          <div class="portal-progress__item">
            <div class="portal-progress__row">
              <span>回放进度</span>
              <strong>62%</strong>
            </div>
            <div class="portal-progress__track">
              <div class="portal-progress__bar" style="width: 62%;"></div>
            </div>
          </div>
        </div>
      </portal-panel>

      <div class="portal-stack">
        <portal-panel title="片段信息" subtitle="关键事件与时间轴">
          <div class="portal-timeline-list">
            <article v-for="item in clips" :key="item.time" class="portal-timeline-item">
              <div class="portal-timeline-item__head">
                <span class="portal-timeline-item__label">{{ item.title }}</span>
                <span class="portal-timeline-item__value">{{ item.time }}</span>
              </div>
              <p class="portal-timeline-item__text">{{ item.text }}</p>
            </article>
          </div>
        </portal-panel>

        <portal-panel title="事件统计" subtitle="回放过程摘要">
          <portal-mini-chart value="14 段" legend="已归档回放片段" :points="[3, 4, 6, 5, 8, 10, 14]" />
        </portal-panel>
      </div>
    </div>

    <div class="portal-grid-3">
      <portal-panel title="关键截图" subtitle="自动截取的异常时刻">
        <div class="snapshot-grid">
          <div v-for="shot in snapshots" :key="shot.title" class="snapshot-card">
            <div class="snapshot-card__thumb"></div>
            <div class="snapshot-card__title">{{ shot.title }}</div>
            <div class="snapshot-card__meta">{{ shot.meta }}</div>
          </div>
        </div>
      </portal-panel>

      <portal-panel title="回放记录" subtitle="最近回看历史">
        <div class="portal-info-list">
          <article v-for="item in records" :key="item.label" class="portal-info-item">
            <div class="portal-info-item__head">
              <span class="portal-info-item__label">{{ item.label }}</span>
              <span class="portal-info-item__value">{{ item.value }}</span>
            </div>
            <p class="portal-info-item__text">{{ item.text }}</p>
          </article>
        </div>
      </portal-panel>

      <portal-panel title="联动结果" subtitle="与告警和工单的闭环关系">
        <div class="portal-rank-list">
          <article v-for="item in links" :key="item.label" class="portal-rank-item">
            <div class="portal-rank-item__head">
              <span class="portal-rank-item__label">{{ item.label }}</span>
              <portal-status-tag :text="item.value" :type="item.type" />
            </div>
            <p class="portal-rank-item__text">{{ item.text }}</p>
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

export default {
  name: 'SmartInspectionRealtimeInspectionReplayCenterPage',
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
        { label: '回放片段', value: '14', unit: '段', meta: '今日自动归档' },
        { label: '关键截图', value: '42', unit: '张', meta: '支持导出' },
        { label: '异常命中', value: '6', unit: '次', meta: '已与告警关联' },
        { label: '平均时长', value: '08:24', unit: '', meta: '单段回放均值' }
      ],
      clips: [
        { title: '主变套管温升异常出现', time: '17:08:22', text: '无人机机头画面中首次出现明显高热区域。' },
        { title: '固定热视频联动校验', time: '17:09:16', text: '系统自动切换储能仓热视频与主画面并排显示。' },
        { title: '告警转工单触发', time: '17:11:03', text: '异常复核完成后，系统自动生成处置工单。' }
      ],
      snapshots: [
        { title: '热斑截图', meta: '17:08:22 / 主变 T1' },
        { title: '储能仓热视频', meta: '17:09:16 / B 区' },
        { title: '异常定位框', meta: '17:10:02 / INV-06' }
      ],
      records: [
        { label: '热成像复核回看', value: '已完成', text: '来自 2025-11-05 17:00 的专项任务。' },
        { label: '夜巡机器狗回放', value: '待查看', text: '系统已生成夜间主控楼巡视回放片段。' },
        { label: '轨道机器人事件回看', value: '已归档', text: '已存入资料档案，可追溯查询。' }
      ],
      links: [
        { label: '告警关联', value: '已闭环', type: 'success', text: '回放结果已反馈到告警中心。' },
        { label: '工单关联', value: '处理中', type: 'warning', text: '运维工单已派发，等待现场处理。' },
        { label: '识别模型标注', value: '已同步', type: 'info', text: '异常片段已加入模型复训样本。' }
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

.replay-stage {
  position: relative;
  min-height: 300px;
  overflow: hidden;
  border: 1px solid rgba(58, 147, 211, 0.22);
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(9, 56, 105, 0.88), rgba(2, 21, 47, 0.98));
}

.replay-stage__screen,
.replay-stage__scan {
  position: absolute;
  inset: 0;
}

.replay-stage__screen {
  background:
    radial-gradient(circle at 24% 30%, rgba(255, 130, 102, 0.46), transparent 20%),
    radial-gradient(circle at 76% 68%, rgba(95, 70, 189, 0.32), transparent 22%),
    linear-gradient(135deg, rgba(234, 233, 220, 0.18), rgba(32, 48, 64, 0.18));
}

.replay-stage__scan {
  background: repeating-linear-gradient(180deg, rgba(98, 182, 255, 0.08) 0 2px, transparent 2px 6px);
}

.replay-stage__meta {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: grid;
  gap: 6px;
  padding: 10px 12px;
  border: 1px solid rgba(83, 190, 248, 0.24);
  border-radius: 12px;
  background: rgba(3, 29, 63, 0.88);
  color: #eaf9ff;
  font-size: 12px;
}

.snapshot-grid {
  display: grid;
  gap: 12px;
}

.snapshot-card {
  padding: 12px;
  border: 1px solid rgba(57, 146, 214, 0.2);
  border-radius: 14px;
  background: rgba(4, 38, 82, 0.56);
}

.snapshot-card__thumb {
  height: 92px;
  border-radius: 10px;
  background:
    radial-gradient(circle at 28% 28%, rgba(255, 126, 69, 0.56), transparent 20%),
    linear-gradient(135deg, rgba(47, 110, 176, 0.76), rgba(13, 26, 54, 0.9));
}

.snapshot-card__title {
  margin-top: 10px;
  color: #eefaff;
  font-size: 14px;
  font-weight: 600;
}

.snapshot-card__meta {
  margin-top: 6px;
  color: rgba(173, 218, 250, 0.72);
  font-size: 12px;
}
</style>

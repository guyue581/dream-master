<template>
  <div class="emotion-tracker-page max-w-5xl mx-auto">
    <!-- 页面标题 -->
    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold text-gradient-gold mb-3">🌡️ 情绪追踪</h1>
      <p class="text-ancient-cream/60">深入了解你的情绪世界，发现潜意识的语言</p>
    </div>

    <!-- 时间范围选择 -->
    <div class="mb-6 flex justify-center gap-4">
      <button
        v-for="period in timePeriods"
        :key="period.value"
        @click="selectedPeriod = period.value"
        :class="[
          'px-4 py-2 rounded-lg transition-all',
          selectedPeriod === period.value 
            ? 'bg-ancient-gold text-ancient-black' 
            : 'bg-ancient-purple/30 text-ancient-cream/70 hover:bg-ancient-purple/50'
        ]"
      >
        {{ period.label }}
      </button>
    </div>

    <!-- 情绪轮概览 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <!-- 情绪轮 -->
      <div class="p-6 rounded-2xl golden-border golden-glow bg-ancient-purple/30">
        <h2 class="text-xl font-bold text-ancient-gold mb-4 flex items-center">
          <span class="text-2xl mr-2">🎡</span>
          情绪分布
        </h2>
        
        <div v-if="emotionData.total > 0" class="emotion-wheel-container">
          <!-- 情绪轮可视化 -->
          <div class="emotion-wheel flex justify-center mb-6">
            <div class="relative">
              <svg width="280" height="280" viewBox="0 0 280 280">
                <!-- 背景圆 -->
                <circle cx="140" cy="140" r="130" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="20"/>
                
                <!-- 情绪扇区 -->
                <g v-for="(emotion, index) in emotionData.emotions" :key="emotion.id">
                  <path
                    :d="getSectorPath(index, emotion.percentage)"
                    :fill="emotion.color"
                    :opacity="emotion.count > 0 ? 0.8 : 0.2"
                    class="transition-all cursor-pointer hover:opacity-100"
                    @mouseenter="hoveredEmotion = emotion"
                    @mouseleave="hoveredEmotion = null"
                  />
                </g>
                
                <!-- 中心文字 -->
                <text x="140" y="130" text-anchor="middle" fill="#F5E6D3" font-size="14">
                  {{ emotionData.total }}次梦境
                </text>
                <text x="140" y="150" text-anchor="middle" fill="#FFD700" font-size="12">
                  {{ emotionData.dominantEmotion?.icon }} {{ emotionData.dominantEmotion?.name }}
                </text>
              </svg>
            </div>
          </div>
          
          <!-- 情绪图例 -->
          <div class="emotion-legend grid grid-cols-2 gap-2">
            <div
              v-for="emotion in emotionData.emotions.filter(e => e.count > 0)"
              :key="emotion.id"
              class="flex items-center gap-2 p-2 rounded-lg bg-black/20"
            >
              <span class="text-xl">{{ emotion.icon }}</span>
              <span class="text-sm text-ancient-cream/80 flex-1">{{ emotion.name }}</span>
              <span class="text-xs text-ancient-gold">{{ emotion.percentage }}%</span>
            </div>
          </div>
        </div>
        
        <!-- 空状态 -->
        <div v-else class="text-center py-12 text-ancient-cream/50">
          <div class="text-5xl mb-4">📊</div>
          <p>还没有足够的数据</p>
          <p class="text-sm mt-2">记录更多梦境来分析你的情绪模式</p>
        </div>
      </div>

      <!-- 情绪趋势 -->
      <div class="p-6 rounded-2xl golden-border golden-glow bg-ancient-purple/30">
        <h2 class="text-xl font-bold text-ancient-gold mb-4 flex items-center">
          <span class="text-2xl mr-2">📈</span>
          情绪趋势
        </h2>
        
        <div v-if="emotionTrend.length > 0" class="trend-chart">
          <!-- 趋势柱状图 -->
          <div class="flex items-end justify-around h-48 gap-2">
            <div
              v-for="week in emotionTrend"
              :key="week.week"
              class="flex-1 flex flex-col items-center"
            >
              <div class="w-full flex items-end justify-center gap-1" style="height: 140px;">
                <div
                  v-for="emotion in coreEmotions.slice(0, 4)"
                  :key="emotion.id"
                  :style="{
                    width: '8px',
                    height: `${Math.max(10, (week.emotions[emotion.id] || 0) * 20)}px`,
                    backgroundColor: emotion.color,
                    borderRadius: '2px',
                    opacity: week.emotions[emotion.id] > 0 ? 0.8 : 0.2
                  }"
                />
              </div>
              <span class="text-xs text-ancient-cream/50 mt-2">{{ week.week }}</span>
              <span class="text-xs text-ancient-gold">{{ week.dreams }}个</span>
            </div>
          </div>
          
          <!-- 图例 -->
          <div class="flex justify-center gap-4 mt-4 flex-wrap">
            <div
              v-for="emotion in coreEmotions.slice(0, 4)"
              :key="emotion.id"
              class="flex items-center gap-1"
            >
              <div
                class="w-3 h-3 rounded"
                :style="{ backgroundColor: emotion.color }"
              />
              <span class="text-xs text-ancient-cream/60">{{ emotion.name }}</span>
            </div>
          </div>
        </div>
        
        <div v-else class="text-center py-12 text-ancient-cream/50">
          <div class="text-5xl mb-4">📈</div>
          <p>趋势数据不足</p>
        </div>
      </div>
    </div>

    <!-- 混合情绪 -->
    <div v-if="emotionData.mixedEmotions && emotionData.mixedEmotions.length > 0" 
         class="mb-8 p-6 rounded-2xl golden-border bg-ancient-purple/30">
      <h2 class="text-xl font-bold text-ancient-gold mb-4 flex items-center">
        <span class="text-2xl mr-2">🔮</span>
        复杂情绪
      </h2>
      
      <div class="flex flex-wrap gap-3">
        <div
          v-for="mixed in emotionData.mixedEmotions"
          :key="mixed.id"
          class="flex items-center gap-2 px-4 py-2 rounded-full"
          :style="{ backgroundColor: mixed.color + '30', borderColor: mixed.color }"
        >
          <span class="text-lg">{{ mixed.name }}</span>
          <span class="text-xs text-ancient-cream/60">×{{ mixed.count }}</span>
        </div>
      </div>
    </div>

    <!-- 健康建议 -->
    <div v-if="advices.length > 0" class="mb-8 p-6 rounded-2xl golden-border golden-glow bg-ancient-purple/30">
      <h2 class="text-xl font-bold text-ancient-gold mb-4 flex items-center">
        <span class="text-2xl mr-2">💡</span>
        情绪洞察与建议
      </h2>
      
      <div class="space-y-4">
        <div
          v-for="(advice, index) in advices"
          :key="index"
          class="p-4 rounded-xl bg-black/20"
        >
          <div class="flex items-start gap-3">
            <span class="text-2xl">{{ advice.icon }}</span>
            <div class="flex-1">
              <h3 class="font-bold text-ancient-gold mb-1">{{ advice.title }}</h3>
              <p class="text-sm text-ancient-cream/70 mb-2">{{ advice.content }}</p>
              <div v-if="advice.actions" class="flex flex-wrap gap-2">
                <span
                  v-for="action in advice.actions"
                  :key="action"
                  class="px-2 py-1 text-xs rounded bg-ancient-gold/20 text-ancient-gold"
                >
                  {{ action }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 情绪对比 -->
    <div v-if="comparison" class="mb-8 p-6 rounded-2xl golden-border golden-glow bg-ancient-purple/30">
      <h2 class="text-xl font-bold text-ancient-gold mb-4 flex items-center">
        <span class="text-2xl mr-2">⚖️</span>
        情绪变化对比
      </h2>
      
      <p class="text-sm text-ancient-cream/70 mb-4">{{ comparison.summary.message }}</p>
      
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div
          v-for="change in comparison.changes.slice(0, 8)"
          :key="change.id"
          class="p-3 rounded-lg bg-black/20 text-center"
        >
          <div class="text-2xl mb-1">{{ change.icon }}</div>
          <div class="text-sm text-ancient-cream/80">{{ change.name }}</div>
          <div 
            class="text-lg font-bold mt-1"
            :class="change.change > 0 ? 'text-green-400' : change.change < 0 ? 'text-red-400' : 'text-ancient-cream/50'"
          >
            {{ change.change > 0 ? '+' : '' }}{{ change.change }}
          </div>
        </div>
      </div>
    </div>

    <!-- 返回按钮 -->
    <div class="text-center">
      <button
        @click="$router.push('/')"
        class="px-6 py-3 rounded-full bg-ancient-purple/50 text-ancient-cream hover:bg-ancient-purple/70 transition-all"
      >
        ← 返回首页
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useAppStore } from '../stores/app.js';
import {
  coreEmotions,
  generateEmotionWheelData,
  generateEmotionTrend,
  getEmotionHealthAdvice,
  compareEmotionPeriods
} from '../utils/emotionTracker.js';

const store = useAppStore();

// 时间范围选项
const timePeriods = [
  { label: '最近7天', value: 7 },
  { label: '最近30天', value: 30 },
  { label: '最近90天', value: 90 },
  { label: '全部', value: 365 }
];

const selectedPeriod = ref(30);
const hoveredEmotion = ref(null);

// 计算属性
const emotionData = computed(() => {
  return generateEmotionWheelData(store.history, selectedPeriod.value);
});

const emotionTrend = computed(() => {
  return generateEmotionTrend(store.history, 4);
});

const advices = computed(() => {
  return getEmotionHealthAdvice(emotionData.value);
});

const comparison = computed(() => {
  return compareEmotionPeriods(store.history, selectedPeriod.value <= 7 ? 'week' : 'month');
});

// 生成情绪轮扇区路径
function getSectorPath(index, percentage) {
  const centerX = 140;
  const centerY = 140;
  const radius = 130;
  const innerRadius = 50;
  
  const startAngle = (index * 45 - 90) * Math.PI / 180;
  const sweepAngle = (percentage * 3.6) * Math.PI / 180;
  const endAngle = startAngle + sweepAngle;
  
  const x1 = centerX + radius * Math.cos(startAngle);
  const y1 = centerY + radius * Math.sin(startAngle);
  const x2 = centerX + radius * Math.cos(endAngle);
  const y2 = centerY + radius * Math.sin(endAngle);
  const x3 = centerX + innerRadius * Math.cos(endAngle);
  const y3 = centerY + innerRadius * Math.sin(endAngle);
  const x4 = centerX + innerRadius * Math.cos(startAngle);
  const y4 = centerY + innerRadius * Math.sin(startAngle);
  
  const largeArc = percentage > 50 ? 1 : 0;
  
  return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4} Z`;
}

// 生命周期
onMounted(async () => {
  await store.loadSettings();
});
</script>

<style scoped>
.emotion-wheel-container {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.trend-chart {
  animation: fadeIn 0.6s ease-out;
}
</style>

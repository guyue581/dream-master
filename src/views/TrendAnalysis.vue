<template>
  <div class="trend-analysis-page">
    <!-- 页面标题 -->
    <div class="flex justify-between items-center mb-6">
      <div>
        <h2 class="text-xl font-bold text-gradient-gold flex items-center gap-2">
          <span>📈</span> 历史趋势分析
        </h2>
        <p class="text-sm text-ancient-cream/50 mt-1">深入了解你的梦境模式</p>
      </div>
      <button
        @click="exportPDF"
        class="px-4 py-2 text-sm rounded-lg bg-ancient-gold/10 text-ancient-gold hover:bg-ancient-gold/20 transition-all flex items-center gap-2"
      >
        <span>📄</span> 导出报告
      </button>
    </div>

    <!-- 空状态 -->
    <div v-if="dreams.length === 0" class="text-center py-12">
      <div class="text-5xl mb-4">📊</div>
      <p class="text-ancient-cream/60">暂无梦境数据</p>
      <p class="text-sm text-ancient-cream/40 mt-2">开始记录梦境，探索潜意识规律</p>
    </div>

    <div v-else class="space-y-6">
      <!-- 统计概览卡片 -->
      <div class="grid grid-cols-4 gap-4">
        <div class="stat-card p-4 rounded-xl bg-ancient-purple/30 border border-ancient-gold/20">
          <div class="text-3xl mb-2">🌙</div>
          <div class="text-2xl font-bold text-ancient-gold">{{ summary.totalDreams }}</div>
          <div class="text-xs text-ancient-cream/50">梦境总数</div>
        </div>
        <div class="stat-card p-4 rounded-xl bg-ancient-purple/30 border border-ancient-gold/20">
          <div class="text-3xl mb-2">📅</div>
          <div class="text-2xl font-bold text-ancient-gold">{{ summary.avgPerWeek }}</div>
          <div class="text-xs text-ancient-cream/50">平均每周</div>
        </div>
        <div class="stat-card p-4 rounded-xl bg-ancient-purple/30 border border-ancient-gold/20">
          <div class="text-3xl mb-2">{{ getEmotionIcon(summary.dominantEmotion) }}</div>
          <div class="text-lg font-bold text-ancient-gold">{{ getEmotionLabel(summary.dominantEmotion) }}</div>
          <div class="text-xs text-ancient-cream/50">主导情绪</div>
        </div>
        <div class="stat-card p-4 rounded-xl bg-ancient-purple/30 border border-ancient-gold/20">
          <div class="text-3xl mb-2">🏷️</div>
          <div class="text-lg font-bold text-ancient-gold truncate">{{ summary.dominantType || '未知' }}</div>
          <div class="text-xs text-ancient-cream/50">常见类型</div>
        </div>
      </div>

      <!-- 洞察卡片 -->
      <div v-if="summary.insights.length > 0" class="p-4 rounded-xl bg-blue-900/20 border border-blue-500/30">
        <h3 class="text-sm font-bold text-blue-300 mb-3 flex items-center">
          <span class="mr-2">💡</span> 梦境洞察
        </h3>
        <ul class="space-y-2">
          <li v-for="(insight, index) in summary.insights" :key="index" class="text-sm text-blue-200/80 flex items-start gap-2">
            <span class="text-blue-400 mt-0.5">•</span>
            {{ insight }}
          </li>
        </ul>
      </div>

      <!-- 趋势图表 -->
      <div class="p-6 rounded-xl golden-border bg-ancient-purple/30">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-bold text-ancient-gold">📊 梦境频率趋势</h3>
          <div class="flex gap-2">
            <button
              v-for="period in periods"
              :key="period.value"
              @click="activePeriod = period.value"
              :class="['px-3 py-1 text-xs rounded-lg transition-all', activePeriod === period.value ? 'bg-ancient-gold text-ancient-black' : 'bg-white/10 text-ancient-cream/60']"
            >
              {{ period.label }}
            </button>
          </div>
        </div>
        
        <!-- SVG 趋势图 -->
        <div class="chart-container">
          <svg :width="chartWidth" :height="chartHeight" class="w-full">
            <!-- 网格线 -->
            <g class="grid-lines">
              <line v-for="i in 5" :key="i" :x1="padding" :y1="padding + (i-1) * (chartHeight - padding * 2) / 4" :x2="chartWidth - padding" :y2="padding + (i-1) * (chartHeight - padding * 2) / 4" stroke="rgba(212, 175, 55, 0.1)" stroke-dasharray="4" />
            </g>
            
            <!-- 面积填充 -->
            <path :d="areaPath" fill="url(#gradient)" opacity="0.3" />
            
            <!-- 线条 -->
            <path :d="linePath" fill="none" stroke="#D4AF37" stroke-width="2" stroke-linecap="round" />
            
            <!-- 数据点 -->
            <g class="data-points">
              <circle
                v-for="(point, index) in chartPoints"
                :key="index"
                :cx="point.x"
                :cy="point.y"
                r="4"
                fill="#D4AF37"
                class="cursor-pointer hover:r-6 transition-all"
              >
                <title>{{ point.label }}: {{ point.value }}个</title>
              </circle>
            </g>
            
            <!-- X轴标签 -->
            <g class="x-labels">
              <text
                v-for="(point, index) in chartPoints"
                :key="index"
                :x="point.x"
                :y="chartHeight - 10"
                text-anchor="middle"
                class="text-xs fill-ancient-cream/50"
              >
                {{ point.label }}
              </text>
            </g>
            
            <!-- 渐变定义 -->
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.8" />
                <stop offset="100%" stop-color="#D4AF37" stop-opacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <!-- 情绪趋势 -->
      <div class="p-6 rounded-xl golden-border bg-ancient-purple/30">
        <h3 class="text-lg font-bold text-ancient-gold mb-4">🌡️ 情绪变化趋势</h3>
        <div class="emotion-timeline">
          <div
            v-for="(item, index) in emotionTrend"
            :key="index"
            class="emotion-item flex items-center gap-3 mb-2"
          >
            <div class="w-20 text-xs text-ancient-cream/60">{{ item.label }}</div>
            <div class="flex-1 h-8 rounded-lg relative overflow-hidden bg-ancient-deep-purple/50">
              <div
                class="h-full rounded-lg transition-all flex items-center justify-end pr-2"
                :style="{ width: getEmotionBarWidth(item.avgEmotion), backgroundColor: getEmotionColor(item.avgEmotion) }"
              >
                <span v-if="item.avgEmotion" class="text-xs text-white font-medium">{{ item.avgEmotion.toFixed(1) }}</span>
              </div>
            </div>
            <div class="w-20 text-xs text-ancient-cream/60">{{ item.emotionLabel }}</div>
          </div>
        </div>
        
        <!-- 情绪图例 -->
        <div class="mt-4 flex flex-wrap gap-4">
          <div class="flex items-center gap-2 text-xs text-ancient-cream/60">
            <span class="w-3 h-3 rounded-full bg-green-500"></span>
            积极
          </div>
          <div class="flex items-center gap-2 text-xs text-ancient-cream/60">
            <span class="w-3 h-3 rounded-full bg-yellow-500"></span>
            中性
          </div>
          <div class="flex items-center gap-2 text-xs text-ancient-cream/60">
            <span class="w-3 h-3 rounded-full bg-red-500"></span>
            消极
          </div>
        </div>
      </div>

      <!-- 梦境类型分布 -->
      <div class="p-6 rounded-xl golden-border bg-ancient-purple/30">
        <h3 class="text-lg font-bold text-ancient-gold mb-4">🏷️ 梦境类型分布</h3>
        <div class="type-distribution">
          <div
            v-for="item in typeDistribution"
            :key="item.type"
            class="type-item mb-3"
          >
            <div class="flex justify-between items-center mb-1">
              <span class="text-sm text-ancient-cream/80">{{ item.type }}</span>
              <span class="text-sm text-ancient-gold">{{ item.count }}次 ({{ item.percentage }}%)</span>
            </div>
            <div class="h-3 rounded-full bg-ancient-deep-purple/50 overflow-hidden">
              <div
                class="h-full rounded-full transition-all"
                :style="{ width: item.percentage + '%', backgroundColor: getTypeColor(item.type) }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 热门关键词 -->
      <div class="p-6 rounded-xl golden-border bg-ancient-purple/30">
        <h3 class="text-lg font-bold text-ancient-gold mb-4">☁️ 热门关键词</h3>
        <div class="keyword-cloud flex flex-wrap gap-2">
          <span
            v-for="(item, index) in topKeywords"
            :key="item.keyword"
            class="px-4 py-2 rounded-full bg-ancient-gold/10 border border-ancient-gold/20 text-ancient-cream/80 hover:bg-ancient-gold/20 transition-all cursor-pointer"
            :style="{ fontSize: getKeywordSize(item.count) + 'px', opacity: 0.6 + (item.count / maxKeywordCount) * 0.4 }"
          >
            {{ item.keyword }}
            <span class="ml-1 text-xs text-ancient-gold/60">({{ item.count }})</span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { generateTrendSummary, calculateDreamFrequency, calculateEmotionTrend, calculateTypeDistribution, calculateKeywordTrend } from '../utils/trendAnalysis'

const store = useAppStore()
const dreams = computed(() => store.history)

const activePeriod = ref('week')
const periods = [
  { value: 'week', label: '本周' },
  { value: 'month', label: '本月' },
  { value: 'year', label: '今年' }
]

// 图表配置
const chartWidth = 700
const chartHeight = 250
const padding = 40

// 计算摘要
const summary = computed(() => {
  return generateTrendSummary(dreams.value)
})

// 频率数据
const frequencyData = computed(() => {
  return calculateDreamFrequency(dreams.value, activePeriod.value)
})

// 情绪趋势
const emotionTrend = computed(() => {
  return calculateEmotionTrend(dreams.value, activePeriod.value)
})

// 类型分布
const typeDistribution = computed(() => {
  return calculateTypeDistribution(dreams.value)
})

// 热门关键词
const topKeywords = computed(() => {
  return calculateKeywordTrend(dreams.value, 10)
})

const maxKeywordCount = computed(() => {
  return Math.max(...topKeywords.value.map(k => k.count), 1)
})

// 图表数据
const chartPoints = computed(() => {
  const data = frequencyData.value
  if (!data || data.length === 0) return []
  
  const values = data.map(d => d.count)
  const max = Math.max(...values, 1)
  const min = 0
  const range = max - min || 1
  
  return data.map((d, i) => ({
    x: padding + (i / Math.max(data.length - 1, 1)) * (chartWidth - padding * 2),
    y: padding + (chartHeight - padding * 2) - ((d.count - min) / range) * (chartHeight - padding * 2),
    value: d.count,
    label: d.label
  }))
})

const linePath = computed(() => {
  const points = chartPoints.value
  if (points.length === 0) return ''
  
  return points.map((p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`
    return `L ${p.x} ${p.y}`
  }).join(' ')
})

const areaPath = computed(() => {
  const points = chartPoints.value
  if (points.length === 0) return ''
  
  return linePath.value + ` L ${points[points.length - 1].x} ${chartHeight - padding} L ${padding} ${chartHeight - padding} Z`
})

// 辅助函数
function getEmotionIcon(emotion) {
  const icons = {
    happy: '😊',
    excited: '🤩',
    peaceful: '😌',
    confused: '😕',
    anxious: '😰',
    fearful: '😨',
    sad: '😢',
    angry: '😠'
  }
  return icons[emotion] || '🌙'
}

function getEmotionLabel(emotion) {
  const labels = {
    happy: '开心',
    excited: '兴奋',
    peaceful: '平静',
    confused: '困惑',
    anxious: '焦虑',
    fearful: '恐惧',
    sad: '悲伤',
    angry: '愤怒'
  }
  return labels[emotion] || '未知'
}

function getEmotionColor(avgEmotion) {
  if (!avgEmotion) return '#6b7280'
  if (avgEmotion >= 4) return '#22c55e'
  if (avgEmotion >= 3) return '#eab308'
  return '#ef4444'
}

function getEmotionBarWidth(avgEmotion) {
  if (!avgEmotion) return '0%'
  return Math.min((avgEmotion / 5) * 100, 100) + '%'
}

function getTypeColor(type) {
  const colors = {
    '飞行': '#8b5cf6',
    '追逐': '#ef4444',
    '坠落': '#f59e0b',
    '考试': '#3b82f6',
    '死亡': '#6b7280',
    '亲人': '#ec4899',
    '动物': '#a855f7',
    '水': '#06b6d4',
    '房屋': '#84cc16',
    '工作': '#14b8a6'
  }
  return colors[type] || '#D4AF37'
}

function getKeywordSize(count) {
  return 12 + Math.min(count * 2, 10)
}

async function exportPDF() {
  const container = document.querySelector('.trend-analysis-page')
  if (!container) return

  try {
    const html2canvas = (await import('html2canvas')).default
    const { jsPDF } = await import('jspdf')

    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#1A0F2E',
      logging: false
    })

    const imgData = canvas.toDataURL('image/png')
    const imgWidth = 210
    const pageHeight = 297
    const imgHeight = (canvas.height * imgWidth) / canvas.width

    const doc = new jsPDF('p', 'mm', 'a4')
    let heightLeft = imgHeight
    let position = 0

    doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight

    while (heightLeft > 0) {
      position = heightLeft - imgHeight
      doc.addPage()
      doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
    }

    doc.save(`趋势分析报告_${new Date().toISOString().split('T')[0]}.pdf`)
  } catch (error) {
    console.error('导出PDF失败:', error)
    alert('导出PDF失败: ' + error.message)
  }
}
</script>

<style scoped>
.chart-container {
  overflow-x: auto;
}
</style>

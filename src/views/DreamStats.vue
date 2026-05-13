<template>
  <div class="dream-stats">
    <!-- 标题栏 -->
    <div class="flex justify-between items-center mb-6">
      <div>
        <h2 class="text-xl font-bold text-ancient-gold flex items-center gap-2">
          <span>📊</span> 梦境统计
        </h2>
        <p class="text-sm text-ancient-cream/50 mt-1">探索你的梦境模式</p>
      </div>
      <div class="flex gap-2">
        <button
          @click="activeTab = 'calendar'"
          :class="['px-4 py-2 rounded-lg text-sm transition-all', activeTab === 'calendar' ? 'bg-ancient-gold text-ancient-black' : 'bg-white/10 text-ancient-cream/60']"
        >
          📅 情绪日历
        </button>
        <button
          @click="activeTab = 'keywords'"
          :class="['px-4 py-2 rounded-lg text-sm transition-all', activeTab === 'keywords' ? 'bg-ancient-gold text-ancient-black' : 'bg-white/10 text-ancient-cream/60']"
        >
          ☁️ 关键词云
        </button>
        <button
          @click="activeTab = 'types'"
          :class="['px-4 py-2 rounded-lg text-sm transition-all', activeTab === 'types' ? 'bg-ancient-gold text-ancient-black' : 'bg-white/10 text-ancient-cream/60']"
        >
          🏷️ 类型分析
        </button>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-if="history.length === 0" class="text-center py-12">
      <div class="text-5xl mb-4">🌙</div>
      <p class="text-ancient-cream/60">暂无梦境数据</p>
      <p class="text-sm text-ancient-cream/40 mt-2">开始记录你的梦境，探索潜意识奥秘</p>
    </div>

    <!-- 情绪日历 -->
    <div v-else-if="activeTab === 'calendar'" class="calendar-view">
      <h3 class="text-sm font-medium text-ancient-cream/70 mb-4">本月梦境情绪日历</h3>
      <div class="calendar-grid">
        <div class="calendar-header">
          <span v-for="day in ['日','一','二','三','四','五','六']" :key="day">{{ day }}</span>
        </div>
        <div class="calendar-body">
          <!-- 填充空白 -->
          <div v-for="i in firstDayOfMonth" :key="'empty-' + i" class="calendar-day empty"></div>
          <!-- 日期 -->
          <div
            v-for="day in daysInMonth"
            :key="day"
            class="calendar-day"
            :class="{ 'has-dream': getDayData(day).count > 0 }"
            :title="getDayData(day).tooltip"
          >
            <span class="day-number">{{ day }}</span>
            <div
              v-if="getDayData(day).count > 0"
              class="emotion-dot"
              :style="{ backgroundColor: getEmotionColor(getDayData(day).avgEmotion) }"
            ></div>
          </div>
        </div>
      </div>
      
      <!-- 图例 -->
      <div class="calendar-legend">
        <span class="legend-item">
          <span class="legend-dot" style="background: #4ade80"></span>
          积极
        </span>
        <span class="legend-item">
          <span class="legend-dot" style="background: #fbbf24"></span>
          中性
        </span>
        <span class="legend-item">
          <span class="legend-dot" style="background: #f87171"></span>
          消极
        </span>
        <span class="legend-item ml-4">
          <span class="legend-dot" style="background: rgba(255,255,255,0.2)"></span>
          无记录
        </span>
      </div>
    </div>

    <!-- 关键词云 -->
    <div v-else-if="activeTab === 'keywords'" class="keywords-view">
      <h3 class="text-sm font-medium text-ancient-cream/70 mb-4">梦境关键词分布</h3>
      <div class="keyword-cloud">
        <span
          v-for="(item, index) in keywordCloud"
          :key="index"
          class="keyword-item"
          :style="{
            fontSize: getKeywordSize(item.count) + 'px',
            color: getKeywordColor(item.count),
            opacity: 0.6 + (item.count / maxKeywordCount) * 0.4
          }"
        >
          {{ item.keyword }}
        </span>
      </div>
      
      <!-- 关键词详情 -->
      <div class="mt-6">
        <h4 class="text-sm font-medium text-ancient-cream/70 mb-3">详细统计</h4>
        <div class="keyword-list">
          <div
            v-for="(item, index) in sortedKeywords"
            :key="index"
            class="keyword-list-item"
          >
            <span class="keyword-name">{{ item.keyword }}</span>
            <div class="keyword-bar-container">
              <div
                class="keyword-bar"
                :style="{
                  width: (item.count / maxKeywordCount * 100) + '%',
                  backgroundColor: getKeywordColor(item.count)
                }"
              ></div>
            </div>
            <span class="keyword-count">{{ item.count }}次</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 梦境类型分析 -->
    <div v-else class="types-view">
      <h3 class="text-sm font-medium text-ancient-cream/70 mb-4">梦境类型分布</h3>
      
      <!-- 类型统计卡片 -->
      <div class="types-grid">
        <div
          v-for="(item, index) in sortedDreamTypes"
          :key="index"
          class="type-card"
          :style="{ borderLeftColor: item.color }"
        >
          <div class="type-header">
            <span class="type-icon">{{ item.icon }}</span>
            <span class="type-name">{{ item.name }}</span>
            <span class="type-count">{{ item.count }}次</span>
          </div>
          <div class="type-bar-container">
            <div
              class="type-bar"
              :style="{
                width: (item.count / maxTypeCount * 100) + '%',
                backgroundColor: item.color
              }"
            ></div>
          </div>
          <p class="type-desc">{{ item.description }}</p>
        </div>
      </div>

      <!-- 类型饼图可视化 -->
      <div class="type-pie-section">
        <h4 class="text-sm font-medium text-ancient-cream/70 mb-3">类型占比</h4>
        <div class="type-pie-wrapper">
          <div class="type-pie" :style="pieStyle">
            <div class="pie-inner">
              <span class="pie-total">{{ history.length }}</span>
              <span class="pie-label">梦境总数</span>
            </div>
          </div>
          <div class="type-pie-legend">
            <div
              v-for="(item, index) in sortedDreamTypes"
              :key="index"
              class="pie-legend-item"
            >
              <span class="pie-legend-color" :style="{ backgroundColor: item.color }"></span>
              <span class="pie-legend-name">{{ item.name }}</span>
              <span class="pie-legend-percent">{{ ((item.count / history.length) * 100).toFixed(1) }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 心理学知识推荐 -->
      <div class="psychology-section mt-6">
        <h4 class="text-sm font-medium text-ancient-cream/70 mb-3 flex items-center">
          <span class="mr-2">📚</span> 梦境心理学知识
        </h4>
        <div class="psychology-cards space-y-3">
          <div
            v-for="(psych, index) in psychologyKnowledge"
            :key="index"
            class="psychology-card p-4 rounded-lg bg-ancient-gold/10 border border-ancient-gold/20"
          >
            <div class="flex items-start gap-3">
              <span class="text-2xl">{{ psych.icon }}</span>
              <div class="flex-1">
                <h5 class="text-ancient-gold font-medium mb-1">{{ psych.title }}</h5>
                <p class="text-ancient-cream/60 text-sm mb-2">{{ psych.content }}</p>
                <p class="text-ancient-cream/40 text-xs italic">{{ psych.source }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  history: {
    type: Array,
    default: () => []
  }
})

const activeTab = ref('calendar')

// 获取当前月份信息
const now = new Date()
const currentMonth = now.getMonth()
const currentYear = now.getFullYear()
const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()

// 梦境类型定义
const dreamTypes = [
  { 
    id: 'flying', 
    name: '飞行梦', 
    icon: '🚀', 
    color: '#3b82f6',
    keywords: ['飞', '飞行', '在天上', '飘', '悬浮', '翅膀', '飞机'],
    description: '象征自由、逃避压力或追求更高目标'
  },
  { 
    id: 'falling', 
    name: '坠落梦', 
    icon: '⬇️', 
    color: '#ef4444',
    keywords: ['坠落', '掉下去', '摔', '失重', '下坠', '跌落'],
    description: '反映焦虑、对失控的恐惧或缺乏安全感'
  },
  { 
    id: 'chased', 
    name: '追逐梦', 
    icon: '🏃', 
    color: '#f59e0b',
    keywords: ['追', '逃跑', '追逐', '追着', '追我', '被追', '逃跑'],
    description: '暗示生活中逃避某种压力或责任'
  },
  { 
    id: 'exam', 
    name: '考试/压力梦', 
    icon: '📝', 
    color: '#8b5cf6',
    keywords: ['考试', '作业', '迟到', '赶不上', '来不及', '工作', '任务'],
    description: '反映对表现、成就或责任的焦虑'
  },
  { 
    id: 'people', 
    name: '人物梦', 
    icon: '👥', 
    color: '#ec4899',
    keywords: ['亲人', '朋友', '父母', '老师', '同事', '认识的人', '熟人'],
    description: '涉及现实中重要人物或人际关系'
  },
  { 
    id: 'animal', 
    name: '动物梦', 
    icon: '🐾', 
    color: '#22c55e',
    keywords: ['狗', '猫', '鸟', '鱼', '蛇', '动物', '虫子', '蜘蛛'],
    description: '代表本能、直觉或自然本性'
  },
  { 
    id: 'water', 
    name: '水相关梦', 
    icon: '🌊', 
    color: '#06b6d4',
    keywords: ['水', '游泳', '溺水', '河流', '大海', '湖泊', '雨', '洗澡'],
    description: '象征情感、潜意识或生命能量'
  },
  { 
    id: 'travel', 
    name: '旅行/探索梦', 
    icon: '✈️', 
    color: '#14b8a6',
    keywords: ['旅行', '旅游', '探险', '迷路', '新地方', '探索', '冒险'],
    description: '反映对新体验的渴望或人生旅途'
  },
  { 
    id: 'death', 
    name: '死亡/危机梦', 
    icon: '💀', 
    color: '#6b7280',
    keywords: ['死', '死亡', '危险', '灾难', '恐怖', '鬼', '幽灵'],
    description: '象征转变、结束或对未知的恐惧'
  },
  { 
    id: 'fantasy', 
    name: '奇幻/超现实梦', 
    icon: '✨', 
    color: '#a855f7',
    keywords: ['魔法', '超能力', '变形', '时空穿梭', '外星人', '未来', '异世界'],
    description: '体现创造力、想象或潜意识的独特表达'
  }
]

// 检测梦境类型
function detectDreamTypes(dreamText) {
  const text = dreamText.toLowerCase()
  const detectedTypes = []
  
  dreamTypes.forEach(type => {
    const matchCount = type.keywords.filter(kw => text.includes(kw.toLowerCase())).length
    if (matchCount > 0) {
      detectedTypes.push({ type: type.id, score: matchCount })
    }
  })
  
  return detectedTypes
}

// 梦境类型统计
const dreamTypeStats = computed(() => {
  const stats = {}
  
  props.history.forEach(item => {
    const dreamText = (item.dream || '') + ' ' + (item.interpretation || '')
    const detectedTypes = detectDreamTypes(dreamText)
    
    // 分配主要类型
    if (detectedTypes.length > 0) {
      const topType = detectedTypes.sort((a, b) => b.score - a.score)[0]
      stats[topType.type] = (stats[topType.type] || 0) + 1
    }
  })
  
  return stats
})

// 排序后的梦境类型
const sortedDreamTypes = computed(() => {
  return dreamTypes
    .filter(type => dreamTypeStats.value[type.id] > 0)
    .map(type => ({
      ...type,
      count: dreamTypeStats.value[type.id] || 0
    }))
    .sort((a, b) => b.count - a.count)
})

// 最大类型次数
const maxTypeCount = computed(() => {
  return Math.max(...sortedDreamTypes.value.map(i => i.count), 1)
})

// 饼图样式
const pieStyle = computed(() => {
  if (sortedDreamTypes.value.length === 0) return {}
  
  const total = props.history.length
  if (total === 0) return {}
  
  let currentAngle = 0
  const segments = sortedDreamTypes.value.map((type, index) => {
    const percent = type.count / total
    const angle = percent * 360
    const segment = {
      color: type.color,
      start: currentAngle,
      end: currentAngle + angle
    }
    currentAngle += angle
    return segment
  })
  
  // 生成多个conic-gradient段
  const gradientParts = segments.map(seg => {
    return `${seg.color} ${seg.start}deg ${seg.end}deg`
  })
  
  return {
    background: `conic-gradient(${gradientParts.join(', ')})`
  }
})

// 提取关键词
const allKeywords = computed(() => {
  const keywords = []
  props.history.forEach(item => {
    if (item.keywords && Array.isArray(item.keywords)) {
      keywords.push(...item.keywords)
    }
  })
  return keywords
})

// 统计关键词出现次数
const keywordStats = computed(() => {
  const stats = {}
  allKeywords.value.forEach(kw => {
    stats[kw] = (stats[kw] || 0) + 1
  })
  return stats
})

// 排序后的关键词
const sortedKeywords = computed(() => {
  return Object.entries(keywordStats.value)
    .map(([keyword, count]) => ({ keyword, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 15)
})

// 最大关键词次数
const maxKeywordCount = computed(() => {
  return Math.max(...sortedKeywords.value.map(i => i.count), 1)
})

// 关键词云（按次数排序取前20）
const keywordCloud = computed(() => {
  return sortedKeywords.value.slice(0, 20)
})

// 获取关键词字体大小
function getKeywordSize(count) {
  const minSize = 12
  const maxSize = 28
  const ratio = count / maxKeywordCount.value
  return minSize + ratio * (maxSize - minSize)
}

// 获取关键词颜色
function getKeywordColor(count) {
  const ratio = count / maxKeywordCount.value
  if (ratio > 0.7) return '#f59e0b' // 金色 - 高频
  if (ratio > 0.4) return '#a855f7' // 紫色 - 中频
  return '#6366f1' // 蓝色 - 普通
}

// 获取每日梦境数据
function getDayData(day) {
  const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  const dayHistory = props.history.filter(item => {
    const itemDate = new Date(item.createdAt).toISOString().split('T')[0]
    return itemDate === dateStr
  })
  
  if (dayHistory.length === 0) {
    return { count: 0, avgEmotion: 50, tooltip: '无梦境记录' }
  }
  
  // 计算平均情绪
  const emotionScores = {
    happy: 80, excited: 85, peaceful: 75,
    confused: 45, anxious: 30, fearful: 20,
    sad: 25, angry: 20,
    indescribable: 50, forgotten: 50
  }

  let emotionSum = 0
  dayHistory.forEach(item => {
    if (item.emotion && emotionScores[item.emotion] !== undefined) {
      emotionSum += emotionScores[item.emotion]
    } else {
      emotionSum += 50
    }
  })
  
  return {
    count: dayHistory.length,
    avgEmotion: emotionSum / dayHistory.length,
    tooltip: `${day}日: ${dayHistory.length}个梦境`
  }
}

// 获取情绪颜色
function getEmotionColor(score) {
  if (score >= 70) return '#4ade80' // 绿色 - 积极
  if (score >= 40) return '#fbbf24' // 黄色 - 中性
  return '#f87171' // 红色 - 消极
}

// 心理学知识库
const psychologyKnowledgeDB = [
  {
    icon: '🧠',
    title: '弗洛伊德《梦的解析》',
    content: '梦是潜意识欲望的满足，通过象征符号表达被压抑的愿望和情感。梦境是我们了解潜意识的重要窗口。',
    source: '西格蒙德·弗洛伊德'
  },
  {
    icon: '🔮',
    title: '荣格原型理论',
    content: '梦中出现的原型意象（英雄、母亲、阴影、智者等）代表人类共同的潜意识结构，反映着你的人格发展历程。',
    source: '卡尔·荣格'
  },
  {
    icon: '⚡',
    title: '梦境的情绪调节功能',
    content: '研究表明，梦境帮助大脑处理情绪记忆，将负面情绪转化为更中性的表征，是心理自我疗愈的重要过程。',
    source: '现代睡眠神经科学'
  },
  {
    icon: '🔄',
    title: '睡眠纺锤波与记忆整合',
    content: 'REM睡眠期间的梦境活动与记忆巩固密切相关，帮助我们将白天学到的知识整合到长期记忆中。',
    source: '睡眠研究实验室'
  },
  {
    icon: '🎭',
    title: '梦的补偿理论',
    content: '梦中往往出现与清醒时相反的情境，这是潜意识在补偿意识层面的失衡，帮助我们实现心理平衡。',
    source: '荣格分析心理学'
  },
  {
    icon: '🌊',
    title: '梦境与创造力',
    content: '许多科学发现和艺术创作都源于梦的灵感，梦境的非线性思维能帮助我们突破常规，找到创新解决方案。',
    source: '创意思维研究'
  }
]

// 根据用户梦境类型推荐心理学知识
const psychologyKnowledge = computed(() => {
  // 获取用户最常见的梦境类型
  const topTypes = sortedDreamTypes.value.slice(0, 3).map(d => d.icon)
  
  // 根据梦境类型选择相关知识
  let relevantKnowledge = []
  
  // 匹配梦境类型选择相关知识
  if (topTypes.includes('🚀')) {
    relevantKnowledge.push(psychologyKnowledgeDB[0]) // 飞行梦 - 弗洛伊德
    relevantKnowledge.push(psychologyKnowledgeDB[4]) // 补偿理论
  }
  if (topTypes.includes('⬇️')) {
    relevantKnowledge.push(psychologyKnowledgeDB[1]) // 荣格原型
    relevantKnowledge.push(psychologyKnowledgeDB[2]) // 情绪调节
  }
  if (topTypes.includes('🏃')) {
    relevantKnowledge.push(psychologyKnowledgeDB[2]) // 情绪调节
    relevantKnowledge.push(psychologyKnowledgeDB[5]) // 创造力
  }
  if (topTypes.includes('💀')) {
    relevantKnowledge.push(psychologyKnowledgeDB[1]) // 荣格原型
    relevantKnowledge.push(psychologyKnowledgeDB[4]) // 补偿理论
  }
  if (topTypes.includes('✨')) {
    relevantKnowledge.push(psychologyKnowledgeDB[5]) // 创造力
    relevantKnowledge.push(psychologyKnowledgeDB[3]) // 记忆整合
  }
  
  // 如果没有特定类型匹配或知识不足，添加通用知识
  if (relevantKnowledge.length < 3) {
    const generalKnowledge = [psychologyKnowledgeDB[0], psychologyKnowledgeDB[2], psychologyKnowledgeDB[3]]
    generalKnowledge.forEach(k => {
      if (!relevantKnowledge.find(r => r.title === k.title)) {
        relevantKnowledge.push(k)
      }
    })
  }
  
  // 随机打乱并返回3-4条
  relevantKnowledge = relevantKnowledge.sort(() => Math.random() - 0.5)
  return relevantKnowledge.slice(0, 4)
})
</script>

<style scoped>
.dream-stats {
  padding: 20px;
}

.calendar-grid {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 16px;
}

.calendar-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 8px;
}

.calendar-header span {
  text-align: center;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  padding: 8px 0;
}

.calendar-body {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.calendar-day {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  position: relative;
  transition: all 0.2s;
}

.calendar-day.empty {
  background: transparent;
}

.calendar-day:not(.empty) {
  background: rgba(255, 255, 255, 0.05);
}

.calendar-day.has-dream {
  cursor: pointer;
}

.calendar-day.has-dream:hover {
  background: rgba(255, 255, 255, 0.15);
}

.day-number {
  font-weight: 500;
}

.emotion-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-top: 2px;
}

.calendar-legend {
  display: flex;
  align-items: center;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.ml-4 {
  margin-left: 16px;
}

.keyword-cloud {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 12px;
  padding: 24px;
  min-height: 150px;
}

.keyword-item {
  cursor: pointer;
  transition: all 0.2s;
  padding: 4px 8px;
  border-radius: 4px;
}

.keyword-item:hover {
  transform: scale(1.1);
  background: rgba(255, 255, 255, 0.1);
}

.keyword-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.keyword-list-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.keyword-name {
  min-width: 80px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
}

.keyword-bar-container {
  flex: 1;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.keyword-bar {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.keyword-count {
  min-width: 50px;
  text-align: right;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

/* 类型分析样式 */
.types-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.type-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 16px;
  border-left: 4px solid;
  transition: all 0.2s;
}

.type-card:hover {
  background: rgba(255, 255, 255, 0.08);
  transform: translateY(-2px);
}

.type-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.type-icon {
  font-size: 24px;
}

.type-name {
  flex: 1;
  font-size: 16px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.type-count {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
}

.type-bar-container {
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 8px;
}

.type-bar {
  height: 100%;
  border-radius: 3px;
  transition: width 0.3s ease;
}

.type-desc {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  line-height: 1.4;
}

/* 饼图样式 */
.type-pie-section {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  padding: 20px;
}

.type-pie-wrapper {
  display: flex;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
}

.type-pie {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  position: relative;
  flex-shrink: 0;
}

.pie-inner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100px;
  height: 100px;
  background: rgba(30, 20, 50, 0.95);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.pie-total {
  font-size: 28px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.9);
}

.pie-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.type-pie-legend {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 200px;
}

.pie-legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.pie-legend-color {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  flex-shrink: 0;
}

.pie-legend-name {
  flex: 1;
  color: rgba(255, 255, 255, 0.8);
}

.pie-legend-percent {
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
}
</style>

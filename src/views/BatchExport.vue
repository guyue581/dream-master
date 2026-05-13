<template>
  <div class="batch-export-page max-w-4xl mx-auto">
    <div class="mb-8">
      <h2 class="text-2xl font-bold text-gradient-gold mb-2">📦 批量导出</h2>
      <p class="text-ancient-cream/60">一次性导出所有历史记录</p>
    </div>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-3 gap-4 mb-6">
      <div class="p-4 rounded-xl bg-ancient-purple/30 border border-ancient-gold/20">
        <div class="text-3xl mb-2">📝</div>
        <div class="text-2xl font-bold text-ancient-gold">{{ dreams.length }}</div>
        <div class="text-sm text-ancient-cream/50">梦境总数</div>
      </div>
      <div class="p-4 rounded-xl bg-ancient-purple/30 border border-ancient-gold/20">
        <div class="text-3xl mb-2">💾</div>
        <div class="text-2xl font-bold text-ancient-gold">{{ estimatedSize }}</div>
        <div class="text-sm text-ancient-cream/50">预估大小</div>
      </div>
      <div class="p-4 rounded-xl bg-ancient-purple/30 border border-ancient-gold/20">
        <div class="text-3xl mb-2">🕐</div>
        <div class="text-2xl font-bold text-ancient-gold">{{ formatDate }}</div>
        <div class="text-sm text-ancient-cream/50">导出时间</div>
      </div>
    </div>

    <!-- 导出选项 -->
    <div class="p-6 rounded-xl golden-border bg-ancient-purple/30 mb-6">
      <h3 class="text-lg font-bold text-ancient-gold mb-4">选择导出格式</h3>
      
      <div class="grid grid-cols-3 gap-4">
        <!-- JSON格式 -->
        <div
          @click="selectedFormat = 'json'"
          class="export-option p-4 rounded-xl cursor-pointer transition-all"
          :class="selectedFormat === 'json' ? 'bg-ancient-gold/20 border-ancient-gold ring-2' : 'bg-ancient-purple/20 border-ancient-gold/20 hover:border-ancient-gold/40'"
        >
          <div class="text-3xl mb-3">📋</div>
          <h4 class="text-lg font-bold text-ancient-gold mb-2">JSON 格式</h4>
          <p class="text-sm text-ancient-cream/60 mb-3">通用数据格式，可用于备份和迁移</p>
          <ul class="text-xs text-ancient-cream/50 space-y-1">
            <li>✓ 完整保留所有数据</li>
            <li>✓ 支持导入回软件</li>
            <li>✓ 文件体积小</li>
            <li>✓ 纯文本可读</li>
          </ul>
        </div>

        <!-- PDF格式 -->
        <div
          @click="selectedFormat = 'pdf'"
          class="export-option p-4 rounded-xl cursor-pointer transition-all"
          :class="selectedFormat === 'pdf' ? 'bg-ancient-gold/20 border-ancient-gold ring-2' : 'bg-ancient-purple/20 border-ancient-gold/20 hover:border-ancient-gold/40'"
        >
          <div class="text-3xl mb-3">📄</div>
          <h4 class="text-lg font-bold text-ancient-gold mb-2">PDF 格式</h4>
          <p class="text-sm text-ancient-cream/60 mb-3">精美排版，适合打印和分享</p>
          <ul class="text-xs text-ancient-cream/50 space-y-1">
            <li>✓ 精美排版设计</li>
            <li>✓ 适合打印阅读</li>
            <li>✓ 便于分享给他人</li>
            <li>✓ 保留梦境日记格式</li>
          </ul>
        </div>

        <!-- 图片格式 -->
        <div
          @click="selectedFormat = 'images'"
          class="export-option p-4 rounded-xl cursor-pointer transition-all"
          :class="selectedFormat === 'images' ? 'bg-ancient-gold/20 border-ancient-gold ring-2' : 'bg-ancient-purple/20 border-ancient-gold/20 hover:border-ancient-gold/40'"
        >
          <div class="text-3xl mb-3">🖼️</div>
          <h4 class="text-lg font-bold text-ancient-gold mb-2">图片格式</h4>
          <p class="text-sm text-ancient-cream/60 mb-3">生成精美图片卡片</p>
          <ul class="text-xs text-ancient-cream/50 space-y-1">
            <li>✓ 每条梦境一张图</li>
            <li>✓ 适合社交媒体</li>
            <li>✓ 美观的视觉设计</li>
            <li>✓ 可批量导出</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 导出选项设置 -->
    <div class="p-6 rounded-xl golden-border bg-ancient-purple/30 mb-6">
      <h3 class="text-lg font-bold text-ancient-gold mb-4">导出设置</h3>
      
      <div class="space-y-4">
        <!-- 日期范围 -->
        <div class="flex items-center gap-4">
          <label class="text-sm text-ancient-cream/70 w-24">日期范围</label>
          <div class="flex items-center gap-2 flex-1">
            <input
              type="date"
              v-model="startDate"
              class="input-ancient px-3 py-2 rounded-lg text-sm"
            />
            <span class="text-ancient-cream/50">至</span>
            <input
              type="date"
              v-model="endDate"
              class="input-ancient px-3 py-2 rounded-lg text-sm"
            />
            <button
              @click="selectAllTime"
              class="px-3 py-2 text-xs rounded-lg bg-white/10 text-ancient-cream/60 hover:bg-white/20 transition-all"
            >
              全部时间
            </button>
          </div>
        </div>

        <!-- 包含内容 -->
        <div class="flex items-center gap-4">
          <label class="text-sm text-ancient-cream/70 w-24">包含内容</label>
          <div class="flex-1 flex flex-wrap gap-4">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" v-model="includeInterpretation" class="w-4 h-4 rounded accent-amber-500" />
              <span class="text-sm text-ancient-cream/80">解读内容</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" v-model="includeKeywords" class="w-4 h-4 rounded accent-amber-500" />
              <span class="text-sm text-ancient-cream/80">关键词</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" v-model="includeEmotion" class="w-4 h-4 rounded accent-amber-500" />
              <span class="text-sm text-ancient-cream/80">情绪标签</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" v-model="includeArchetypes" class="w-4 h-4 rounded accent-amber-500" />
              <span class="text-sm text-ancient-cream/80">原型分析</span>
            </label>
          </div>
        </div>

        <!-- 梦境筛选 -->
        <div class="flex items-center gap-4">
          <label class="text-sm text-ancient-cream/70 w-24">梦境筛选</label>
          <div class="flex-1 flex flex-wrap gap-2">
            <button
              v-for="mode in modeFilters"
              :key="mode.value"
              @click="toggleModeFilter(mode.value)"
              :class="['px-3 py-1 text-xs rounded-full transition-all', selectedModes.includes(mode.value) ? 'bg-ancient-gold text-ancient-black' : 'bg-white/10 text-ancient-cream/60']"
            >
              {{ mode.icon }} {{ mode.label }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 预览区域 -->
    <div v-if="filteredDreams.length > 0" class="p-6 rounded-xl golden-border bg-ancient-purple/30 mb-6">
      <h3 class="text-lg font-bold text-ancient-gold mb-4">
        预览 ({{ filteredDreams.length }} 条梦境)
      </h3>
      <div class="space-y-3 max-h-64 overflow-y-auto">
        <div
          v-for="dream in filteredDreams.slice(0, 5)"
          :key="dream.id"
          class="p-3 rounded-lg bg-ancient-deep-purple/50 border border-ancient-gold/10"
        >
          <div class="flex justify-between items-start mb-2">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 text-xs rounded-full" :class="dream.mode === 'freudian' ? 'bg-blue-900/50 text-blue-300' : 'bg-purple-900/50 text-purple-300'">
                {{ dream.mode === 'freudian' ? '🧠' : '🔮' }} {{ formatDreamDate(dream.createdAt) }}
              </span>
              <span v-if="dream.emotion" class="text-xs text-ancient-cream/50">{{ getEmotionLabel(dream.emotion) }}</span>
            </div>
          </div>
          <p class="text-sm text-ancient-cream/70 truncate">{{ dream.dream }}</p>
        </div>
        <div v-if="filteredDreams.length > 5" class="text-center text-sm text-ancient-cream/50 py-2">
          还有 {{ filteredDreams.length - 5 }} 条梦境...
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else class="text-center py-12 mb-6">
      <div class="text-5xl mb-4">📭</div>
      <p class="text-ancient-cream/60">没有符合条件的数据</p>
      <p class="text-sm text-ancient-cream/40 mt-2">请调整筛选条件</p>
    </div>

    <!-- 导出按钮 -->
    <div class="flex justify-center">
      <button
        @click="startExport"
        :disabled="filteredDreams.length === 0 || isExporting"
        class="btn-ancient px-8 py-4 bg-gradient-to-r from-ancient-gold to-ancient-dark-gold text-ancient-black font-bold rounded-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
      >
        <span v-if="isExporting" class="animate-spin">⏳</span>
        <span v-else>📦</span>
        {{ isExporting ? '导出中...' : '开始导出' }}
      </button>
    </div>

    <!-- 导出进度 -->
    <div v-if="isExporting" class="mt-6">
      <div class="p-4 rounded-xl bg-ancient-purple/20 border border-ancient-gold/20">
        <div class="flex justify-between mb-2">
          <span class="text-sm text-ancient-cream/70">导出进度</span>
          <span class="text-sm text-ancient-gold">{{ exportProgress }}%</span>
        </div>
        <div class="h-2 rounded-full bg-ancient-deep-purple/50 overflow-hidden">
          <div
            class="h-full rounded-full bg-ancient-gold transition-all"
            :style="{ width: exportProgress + '%' }"
          ></div>
        </div>
        <p class="text-xs text-ancient-cream/50 mt-2">{{ exportStatus }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAppStore } from '../stores/app'
import { generateDreamJournalPDF, exportDreamsToJSON } from '../utils/pdfExport'

const store = useAppStore()
const dreams = computed(() => store.history)

const selectedFormat = ref('json')
const startDate = ref('')
const endDate = ref('')
const includeInterpretation = ref(true)
const includeKeywords = ref(true)
const includeEmotion = ref(true)
const includeArchetypes = ref(true)
const selectedModes = ref(['freudian', 'jungian', 'mystical'])
const isExporting = ref(false)
const exportProgress = ref(0)
const exportStatus = ref('')

const modeFilters = [
  { value: 'freudian', label: '弗洛伊德', icon: '🧠' },
  { value: 'jungian', label: '荣格', icon: '🏛️' },
  { value: 'mystical', label: '玄学', icon: '🔮' }
]

const filteredDreams = computed(() => {
  let result = dreams.value
  
  // 日期筛选
  if (startDate.value) {
    result = result.filter(d => new Date(d.createdAt) >= new Date(startDate.value))
  }
  if (endDate.value) {
    result = result.filter(d => new Date(d.createdAt) <= new Date(endDate.value + 'T23:59:59'))
  }
  
  // 模式筛选
  result = result.filter(d => selectedModes.value.includes(d.mode))
  
  return result
})

const estimatedSize = computed(() => {
  const count = filteredDreams.value.length
  if (selectedFormat.value === 'json') {
    return `~${Math.ceil(count * 2)} KB`
  } else if (selectedFormat.value === 'pdf') {
    return `~${Math.ceil(count * 100)} KB`
  } else {
    return `~${Math.ceil(count * 300)} KB`
  }
})

const formatDate = computed(() => {
  return new Date().toLocaleDateString('zh-CN')
})

function selectAllTime() {
  startDate.value = ''
  endDate.value = ''
}

function toggleModeFilter(mode) {
  const index = selectedModes.value.indexOf(mode)
  if (index > -1) {
    selectedModes.value.splice(index, 1)
  } else {
    selectedModes.value.push(mode)
  }
}

function formatDreamDate(dateStr) {
  const date = new Date(dateStr)
  return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`
}

function getEmotionLabel(emotion) {
  const labels = {
    happy: '😊',
    excited: '🤩',
    peaceful: '😌',
    confused: '😕',
    anxious: '😰',
    fearful: '😨',
    sad: '😢',
    angry: '😠'
  }
  return labels[emotion] || ''
}

async function startExport() {
  if (filteredDreams.value.length === 0) return
  
  isExporting.value = true
  exportProgress.value = 0
  
  try {
    if (selectedFormat.value === 'json') {
      exportStatus.value = '正在生成JSON文件...'
      exportProgress.value = 50
      await new Promise(resolve => setTimeout(resolve, 500))
      
      exportDreamsToJSON(filteredDreams.value)
      exportProgress.value = 100
      exportStatus.value = '导出完成！'
      
    } else if (selectedFormat.value === 'pdf') {
      exportStatus.value = '正在生成PDF文件...'
      
      for (let i = 0; i <= 90; i += 10) {
        exportProgress.value = i
        await new Promise(resolve => setTimeout(resolve, 200))
        exportStatus.value = `处理中... ${i}%`
      }
      
      generateDreamJournalPDF(filteredDreams.value, {
        includeAnalysis: includeInterpretation.value,
        includeKeywords: includeKeywords.value,
        startDate: startDate.value,
        endDate: endDate.value
      })
      
      exportProgress.value = 100
      exportStatus.value = 'PDF已下载！'
      
    } else if (selectedFormat.value === 'images') {
      exportStatus.value = '正在生成图片...'
      
      const html2canvas = (await import('html2canvas')).default
      const { jsPDF } = await import('jspdf')
      
      const doc = new jsPDF('p', 'mm', 'a4')
      
      for (let i = 0; i < filteredDreams.value.length; i++) {
        const dream = filteredDreams.value[i]
        const cardEl = document.createElement('div')
        cardEl.style.cssText = 'position:absolute;left:-9999px;top:0;width:800px;padding:40px;background:#1A0F2E;font-family:Microsoft YaHei,sans-serif;'
        cardEl.innerHTML = `
          <div style="color:#D4AF37;font-size:20px;font-weight:bold;margin-bottom:16px;">${new Date(dream.createdAt).toLocaleDateString('zh-CN')}</div>
          <div style="color:#F5E6D3;font-size:14px;line-height:1.8;white-space:pre-wrap;">${dream.dream}</div>
          ${dream.interpretation ? `<div style="color:#F5E6D3;opacity:0.8;font-size:13px;line-height:1.8;margin-top:16px;white-space:pre-wrap;">${dream.interpretation}</div>` : ''}
        `
        document.body.appendChild(cardEl)
        
        try {
          const canvas = await html2canvas(cardEl, { scale: 2, backgroundColor: '#1A0F2E', logging: false })
          const imgData = canvas.toDataURL('image/png')
          const imgWidth = 210
          const imgHeight = (canvas.height * imgWidth) / canvas.width
          
          if (i > 0) doc.addPage()
          doc.addImage(imgData, 'PNG', 0, 0, imgWidth, Math.min(imgHeight, 297))
        } finally {
          document.body.removeChild(cardEl)
        }
        
        exportProgress.value = Math.round(((i + 1) / filteredDreams.value.length) * 100)
      }
      
      doc.save(`梦境图片集_${new Date().toISOString().split('T')[0]}.pdf`)
      exportStatus.value = '图片已下载！'
    }
    
    await new Promise(resolve => setTimeout(resolve, 1000))
    
  } catch (error) {
    console.error('Export error:', error)
    exportStatus.value = '导出失败，请重试'
  } finally {
    isExporting.value = false
  }
}
</script>

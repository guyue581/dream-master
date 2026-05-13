<template>
  <div class="symbol-tracker-page max-w-4xl mx-auto">
    <div class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gradient-gold mb-2">🔮 符号追踪</h1>
        <p class="text-ancient-cream/60">探索梦境中反复出现的秘密</p>
      </div>
    </div>

    <!-- 符号统计概览 -->
    <div class="mb-8 p-6 rounded-xl golden-border golden-glow bg-ancient-purple/30">
      <h2 class="text-lg font-bold text-ancient-gold mb-4 flex items-center">
        <span class="text-2xl mr-2">📊</span>
        梦境符号统计
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="text-center p-4 rounded-lg bg-ancient-deep-purple/50">
          <div class="text-3xl font-bold text-ancient-gold">{{ totalDreams }}</div>
          <div class="text-sm text-ancient-cream/60">梦境总数</div>
        </div>
        <div class="text-center p-4 rounded-lg bg-ancient-deep-purple/50">
          <div class="text-3xl font-bold text-ancient-gold">{{ uniqueSymbols }}</div>
          <div class="text-sm text-ancient-cream/60">不重复符号</div>
        </div>
        <div class="text-center p-4 rounded-lg bg-ancient-deep-purple/50">
          <div class="text-3xl font-bold text-ancient-gold">{{ frequentSymbol?.count || 0 }}</div>
          <div class="text-sm text-ancient-cream/60">最高频符号</div>
        </div>
        <div class="text-center p-4 rounded-lg bg-ancient-deep-purple/50">
          <div class="text-3xl font-bold text-ancient-gold">{{ recurringDreams }}</div>
          <div class="text-sm text-ancient-cream/60">重复梦境</div>
        </div>
      </div>
    </div>

    <!-- 常用符号词云 -->
    <div class="mb-8 p-6 rounded-xl golden-border bg-ancient-purple/30">
      <h2 class="text-lg font-bold text-ancient-gold mb-4 flex items-center">
        <span class="text-2xl mr-2">☁️</span>
        符号频率
      </h2>
      <div class="flex flex-wrap gap-3 justify-center min-h-[120px] items-center">
        <button
          v-for="symbol in sortedSymbols.slice(0, 20)"
          :key="symbol.symbol"
          @click="selectSymbol(symbol.symbol)"
          class="px-4 py-2 rounded-full transition-all hover:scale-105"
          :class="selectedSymbol === symbol.symbol 
            ? 'bg-ancient-gold text-ancient-black' 
            : 'bg-ancient-gold/20 text-ancient-gold border border-ancient-gold/30'"
          :style="{ 
            fontSize: Math.max(12, Math.min(24, 12 + symbol.count * 2)) + 'px',
            opacity: 0.6 + symbol.count * 0.1
          }"
        >
          {{ symbol.symbol }} ×{{ symbol.count }}
        </button>
        <div v-if="sortedSymbols.length === 0" class="text-ancient-cream/50">
          暂无符号数据，记录更多梦境后这里会显示
        </div>
      </div>
    </div>

    <!-- 符号详情 -->
    <div v-if="selectedSymbol" class="mb-8 p-6 rounded-xl golden-border golden-glow bg-ancient-purple/30 animate-fadeIn">
      <div class="flex justify-between items-start mb-4">
        <div>
          <h2 class="text-xl font-bold text-ancient-gold flex items-center">
            <span class="text-3xl mr-3">{{ getSymbolEmoji(selectedSymbol) }}</span>
            {{ selectedSymbol }}
          </h2>
          <p class="text-sm text-ancient-cream/60 mt-1">
            出现 {{ symbolOccurrences.length }} 次，跨越 {{ getSymbolDreamCount() }} 个梦境
          </p>
        </div>
        <button
          @click="selectedSymbol = null"
          class="text-2xl text-ancient-cream/60 hover:text-ancient-cream"
        >
          ✕
        </button>
      </div>

      <!-- 出现时间线 -->
      <div class="mb-6">
        <h3 class="text-sm font-bold text-ancient-gold/70 mb-3">出现时间线</h3>
        <div class="space-y-2 max-h-[200px] overflow-y-auto">
          <div
            v-for="occ in symbolOccurrences"
            :key="occ.id"
            class="flex items-center gap-3 p-3 rounded-lg bg-ancient-deep-purple/50"
          >
            <span class="text-sm text-ancient-gold/80">{{ formatDateShort(occ.date) }}</span>
            <span class="px-2 py-0.5 text-xs rounded-full"
              :class="getModeClass(occ.mode)">
              {{ occ.mode === 'freudian' ? '🧠' : occ.mode === 'jungian' ? '🏛️' : '🔮' }}
            </span>
            <span class="text-sm text-ancient-cream/60 truncate flex-1">{{ occ.dream.slice(0, 50) }}...</span>
          </div>
        </div>
      </div>

      <!-- 符号解读 -->
      <div class="grid md:grid-cols-2 gap-4">
        <!-- 心理学解读 -->
        <div class="p-4 rounded-lg bg-ancient-deep-purple/50">
          <h3 class="text-sm font-bold text-blue-300 mb-3 flex items-center">
            <span class="mr-2">🧠</span>
            心理学视角
          </h3>
          <div class="space-y-2 text-sm text-ancient-cream/80">
            <p><strong>象征意义：</strong>{{ getSymbolMeaning(selectedSymbol).freudian }}</p>
            <p><strong>潜意识关联：</strong>{{ getSymbolMeaning(selectedSymbol).freudianDesire }}</p>
          </div>
        </div>

        <!-- 玄学解读 -->
        <div class="p-4 rounded-lg bg-ancient-deep-purple/50">
          <h3 class="text-sm font-bold text-purple-300 mb-3 flex items-center">
            <span class="mr-2">🔮</span>
            玄学视角
          </h3>
          <div class="space-y-2 text-sm text-ancient-cream/80">
            <p><strong>传统寓意：</strong>{{ getSymbolMeaning(selectedSymbol).mystical }}</p>
            <p><strong>吉凶判断：</strong>{{ getSymbolMeaning(selectedSymbol).fortune }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 符号列表 -->
    <div class="mb-8">
      <h2 class="text-lg font-bold text-ancient-gold mb-4 flex items-center">
        <span class="text-2xl mr-2">📋</span>
        全部符号 ({{ sortedSymbols.length }})
      </h2>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        <div
          v-for="item in sortedSymbols"
          :key="item.symbol"
          @click="selectSymbol(item.symbol)"
          class="p-4 rounded-xl golden-border bg-ancient-purple/20 cursor-pointer card-ancient"
          :class="{ 'ring-2 ring-ancient-gold': selectedSymbol === item.symbol }"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-2xl">{{ getSymbolEmoji(item.symbol) }}</span>
              <span class="font-bold text-ancient-gold">{{ item.symbol }}</span>
            </div>
            <span class="px-2 py-1 text-sm rounded-full bg-ancient-gold/20 text-ancient-gold">
              {{ item.count }}
            </span>
          </div>
          <div class="mt-2 text-xs text-ancient-cream/50">
            {{ getSymbolDreamCount(item.symbol) }} 个梦境涉及此符号
          </div>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-if="sortedSymbols.length === 0" class="text-center py-16">
      <div class="text-6xl mb-6">🔮</div>
      <h3 class="text-xl text-ancient-cream/60 mb-4">暂无符号数据</h3>
      <p class="text-ancient-cream/40 mb-8">开始解梦后，这里会展示梦境中的符号统计</p>
      <router-link
        to="/interpret"
        class="btn-ancient inline-block px-8 py-3 bg-gradient-to-r from-ancient-gold to-ancient-dark-gold text-ancient-black font-bold rounded-full"
      >
        开始解梦 →
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { formatDateShort, getModeLabel, getModeClass } from '../utils/format'

const store = useAppStore()

// 使用 computed 实时同步 store.history
const allDreams = computed(() => store.history || [])
const selectedSymbol = ref(null)

// 预定义符号映射
const symbolMappings = {
  '蛇': { emoji: '🐍', freudian: '潜意识动力、转变与重生的象征，也可能代表潜在的威胁或恐惧', freudianDesire: '对转变的渴望或对原始力量的感知', mystical: '智慧与灵性的象征，也代表财富或小人', fortune: '因情境而异，多有波折' },
  '飞翔': { emoji: '🦅', freudian: '对自由的渴望、逃离束缚或提升自我的愿望', freudianDesire: '追求自由、渴望突破现状', mystical: '步步高升、飞黄腾达之兆', fortune: '大吉' },
  '坠落': { emoji: '⬇️', freudian: '失控感、焦虑或对失败的恐惧', freudianDesire: '潜意识中的不安全感', mystical: '失势之兆，需谨慎行事', fortune: '凶' },
  '水': { emoji: '💧', freudian: '情感的象征，代表潜意识的状态', freudianDesire: '情感的流动与释放', mystical: '财运流动，与情感相关', fortune: '因水态而异' },
  '死亡': { emoji: '💀', freudian: '结束与重生的象征，代表转变', freudianDesire: '对改变的恐惧或期待', mystical: '否极泰来，结束即是开始', fortune: '先凶后吉' },
  '亲人': { emoji: '👨‍👩‍👧', freudian: '家庭关系、情感依赖的投射', freudianDesire: '对家庭温暖的渴望', mystical: '家宅相关，事事顺利', fortune: '吉' },
  '朋友': { emoji: '👫', freudian: '社交需求的投射，代表人际关系的状态', freudianDesire: '社交连接的需求', mystical: '贵人相助', fortune: '吉' },
  '考试': { emoji: '📝', freudian: '压力与自我评价的象征', freudianDesire: '对自我能力的担忧', mystical: '考验与机遇', fortune: '因事而异' },
  '迷路': { emoji: '🌫️', freudian: '迷失感，对方向或目标的困惑', freudianDesire: '需要找到方向', mystical: '前途未明', fortune: '需谨慎' },
  '追逐': { emoji: '🏃', freudian: '逃避或追求的象征', freudianDesire: '对某事的追求或逃避', mystical: '事业进展', fortune: '吉' },
  '房子': { emoji: '🏠', freudian: '自我心灵的象征，代表内心世界', freudianDesire: '对安全感的追求', mystical: '家宅运势', fortune: '因情况而异' },
  '车': { emoji: '🚗', freudian: '人生方向的象征，代表前进的动力', freudianDesire: '对掌控感的需求', mystical: '出行顺利', fortune: '吉' },
  '火': { emoji: '🔥', freudian: '激情与愤怒的象征', freudianDesire: '内心激情或怒火', mystical: '运势旺盛', fortune: '吉中有凶' },
  '金子': { emoji: '💰', freudian: '价值与成就的象征', freudianDesire: '对成功的追求', mystical: '财运亨通', fortune: '大吉' },
  '镜子': { emoji: '🪞', freudian: '自我认知与反思的象征', freudianDesire: '对自我的探索', mystical: '看清自我', fortune: '中性' },
  '楼梯': { emoji: '🪜', freudian: '人生阶段的象征，代表上升或下降', freudianDesire: '追求进步或退步', mystical: '运势起伏', fortune: '因方向而异' },
  '坟墓': { emoji: '🪦', freudian: '结束与放下的象征', freudianDesire: '对过去的告别', mystical: '不祥之兆', fortune: '凶' },
  '婚礼': { emoji: '💒', freudian: '结合与承诺的象征', freudianDesire: '对关系的期待', mystical: '婚姻相关', fortune: '因情况而异' },
  '婴儿': { emoji: '👶', freudian: '新开始与纯真的象征', freudianDesire: '对新生活的期待', mystical: '添丁之兆', fortune: '吉' },
  '动物': { emoji: '🐾', freudian: '本能与自然力量的象征', freudianDesire: '对本能的感知', mystical: '各有寓意', fortune: '因动物而异' },
}

onMounted(async () => {
  await store.loadSettings()
})

const totalDreams = computed(() => allDreams.value.length)

const symbolStats = computed(() => {
  const stats = {}
  const keywords = ['蛇', '飞翔', '坠落', '水', '死亡', '亲人', '朋友', '考试', '迷路', '追逐', '房子', '车', '火', '金子', '镜子', '楼梯', '坟墓', '婚礼', '婴儿', '动物', '树', '花', '天空', '大地', '太阳', '月亮', '星星', '雨', '雪', '风', '云', '山', '海', '河', '鱼', '鸟', '狗', '猫', '猪', '马', '牛', '羊', '龙', '虎', '蛇', '龟', '虫', '蝴蝶', '蜘蛛']

  allDreams.value.forEach(dream => {
    // 从关键词中提取
    if (dream.keywords) {
      dream.keywords.forEach(kw => {
        stats[kw] = stats[kw] || { count: 0, dreams: [] }
        stats[kw].count++
        if (!stats[kw].dreams.includes(dream.id)) {
          stats[kw].dreams.push(dream.id)
        }
      })
    }

    // 从梦境内容中提取常见符号
    keywords.forEach(symbol => {
      if (dream.dream.includes(symbol)) {
        stats[symbol] = stats[symbol] || { count: 0, dreams: [] }
        // 统计出现次数
        const regex = new RegExp(symbol, 'g')
        const matches = dream.dream.match(regex)
        stats[symbol].count += matches ? matches.length : 1
        if (!stats[symbol].dreams.includes(dream.id)) {
          stats[symbol].dreams.push(dream.id)
        }
      }
    })
  })

  return stats
})

const sortedSymbols = computed(() => {
  return Object.entries(symbolStats.value)
    .map(([symbol, data]) => ({ symbol, ...data }))
    .sort((a, b) => b.count - a.count)
})

const uniqueSymbols = computed(() => sortedSymbols.value.length)

const frequentSymbol = computed(() => sortedSymbols.value[0] || null)

const recurringDreams = computed(() => {
  const dreamCounts = {}
  allDreams.value.forEach(d => {
    const key = d.dream.slice(0, 50)
    dreamCounts[key] = (dreamCounts[key] || 0) + 1
  })
  return Object.values(dreamCounts).filter(c => c > 1).length
})

const symbolOccurrences = computed(() => {
  if (!selectedSymbol.value) return []
  return allDreams.value
    .filter(d => {
      return d.keywords?.includes(selectedSymbol.value) || 
             d.dream.includes(selectedSymbol.value)
    })
    .map(d => ({
      id: d.id,
      date: d.createdAt,
      mode: d.mode,
      dream: d.dream
    }))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
})

function getSymbolDreamCount(symbol) {
  const s = symbol || selectedSymbol.value
  return symbolStats.value[s]?.dreams.length || 0
}

function selectSymbol(symbol) {
  selectedSymbol.value = selectedSymbol.value === symbol ? null : symbol
}

function getSymbolEmoji(symbol) {
  return symbolMappings[symbol]?.emoji || '✨'
}

function getSymbolMeaning(symbol) {
  if (symbolMappings[symbol]) {
    return symbolMappings[symbol]
  }
  return {
    freudian: '此符号可能代表潜意识中的某种情感或经历',
    freudianDesire: '建议结合个人经历进行解读',
    mystical: '传统解梦中对此符号有不同解读',
    fortune: '需结合梦境整体情境判断'
  }
}

</script>

<style scoped>
.animate-fadeIn {
  animation: fadeIn 0.4s ease-out forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>

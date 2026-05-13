<template>
  <div class="celebrity-dreams-page">
    <div class="mb-8">
      <h2 class="text-2xl font-bold text-gradient-gold mb-2">⭐ 名人梦境解读</h2>
      <p class="text-ancient-cream/60">探索经典梦境案例，从名人到文学经典</p>
    </div>

    <!-- 分类导航 -->
    <div class="mb-6 flex flex-wrap gap-2">
      <button
        v-for="category in categories"
        :key="category.value"
        @click="activeCategory = category.value"
        :class="['px-4 py-2 rounded-lg text-sm transition-all', activeCategory === category.value ? 'bg-ancient-gold text-ancient-black' : 'bg-white/10 text-ancient-cream/60 hover:bg-white/20']"
      >
        <span class="mr-1">{{ category.icon }}</span>
        {{ category.label }}
      </button>
    </div>

    <!-- 随机推荐 -->
    <div v-if="activeCategory === 'all'" class="mb-8 p-4 rounded-xl bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30">
      <h3 class="text-sm font-bold text-purple-300 mb-3 flex items-center">
        <span class="mr-2">🎲</span> 随机推荐
      </h3>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="c in randomCases"
          :key="c.id"
          @click="selectedCase = c"
          class="px-3 py-1.5 text-xs rounded-full bg-white/10 text-ancient-cream/70 hover:bg-white/20 transition-all"
        >
          {{ c.icon }} {{ c.title }}
        </button>
      </div>
    </div>

    <!-- 案例列表 -->
    <div class="space-y-6">
      <!-- 弗洛伊德案例 -->
      <div v-if="activeCategory === 'all' || activeCategory === 'freudian'" class="case-section">
        <h3 class="text-lg font-bold text-ancient-gold mb-4 flex items-center">
          <span class="mr-2">📚</span> 弗洛伊德经典案例
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="c in freudianCases"
            :key="c.id"
            @click="selectedCase = c"
            class="case-card p-4 rounded-xl golden-border bg-ancient-purple/30 cursor-pointer hover:bg-ancient-purple/40 transition-all"
          >
            <div class="flex items-start gap-3 mb-3">
              <span class="text-2xl">{{ c.icon }}</span>
              <div>
                <h4 class="text-lg font-bold text-ancient-gold">{{ c.title }}</h4>
                <p class="text-xs text-ancient-cream/50">{{ c.dreamer }}</p>
              </div>
            </div>
            <p class="text-sm text-ancient-cream/70 line-clamp-2">{{ c.description }}</p>
            <div class="mt-3 flex items-center gap-2 text-xs text-ancient-cream/40">
              <span>📖</span>
              <span>{{ c.source }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 名人自述 -->
      <div v-if="activeCategory === 'all' || activeCategory === 'celebrity'" class="case-section">
        <h3 class="text-lg font-bold text-ancient-gold mb-4 flex items-center">
          <span class="mr-2">🌟</span> 名人梦境自述
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="c in celebrityDreams"
            :key="c.id"
            @click="selectedCase = c"
            class="case-card p-4 rounded-xl golden-border bg-ancient-purple/30 cursor-pointer hover:bg-ancient-purple/40 transition-all"
          >
            <div class="flex items-start gap-3 mb-3">
              <span class="text-2xl">{{ c.icon }}</span>
              <div>
                <h4 class="text-lg font-bold text-ancient-gold">{{ c.title }}</h4>
                <p class="text-xs text-ancient-cream/50">{{ c.dreamer }}</p>
              </div>
            </div>
            <p class="text-sm text-ancient-cream/70 line-clamp-2">{{ c.description }}</p>
          </div>
        </div>
      </div>

      <!-- 文学经典 -->
      <div v-if="activeCategory === 'all' || activeCategory === 'literary'" class="case-section">
        <h3 class="text-lg font-bold text-ancient-gold mb-4 flex items-center">
          <span class="mr-2">📖</span> 文学经典梦境
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="c in literaryDreams"
            :key="c.id"
            @click="selectedCase = c"
            class="case-card p-4 rounded-xl golden-border bg-ancient-purple/30 cursor-pointer hover:bg-ancient-purple/40 transition-all"
          >
            <div class="flex items-start gap-3 mb-3">
              <span class="text-2xl">{{ c.icon }}</span>
              <div>
                <h4 class="text-lg font-bold text-ancient-gold">{{ c.title }}</h4>
                <p class="text-xs text-ancient-cream/50">{{ c.description.split('。')[0] }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 历史人物 -->
      <div v-if="activeCategory === 'all' || activeCategory === 'historical'" class="case-section">
        <h3 class="text-lg font-bold text-ancient-gold mb-4 flex items-center">
          <span class="mr-2">🏛️</span> 历史人物梦境
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="c in historicalDreams"
            :key="c.id"
            @click="selectedCase = c"
            class="case-card p-4 rounded-xl golden-border bg-ancient-purple/30 cursor-pointer hover:bg-ancient-purple/40 transition-all"
          >
            <div class="flex items-start gap-3 mb-3">
              <span class="text-2xl">{{ c.icon }}</span>
              <div>
                <h4 class="text-lg font-bold text-ancient-gold">{{ c.title }}</h4>
                <p class="text-xs text-ancient-cream/50">{{ c.dreamer }}</p>
              </div>
            </div>
            <p class="text-sm text-ancient-cream/70 line-clamp-2">{{ c.description }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 案例详情弹窗 -->
    <div v-if="selectedCase" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" @click.self="selectedCase = null">
      <div class="max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 rounded-2xl golden-border golden-glow bg-ancient-deep-purple">
        <div class="flex justify-between items-start mb-6">
          <div>
            <div class="flex items-center gap-3 mb-2">
              <span class="text-3xl">{{ selectedCase.icon }}</span>
              <div>
                <h2 class="text-xl font-bold text-ancient-gold">{{ selectedCase.title }}</h2>
                <span class="px-2 py-0.5 text-xs rounded-full bg-ancient-gold/20 text-ancient-gold">{{ selectedCase.category }}</span>
              </div>
            </div>
            <p class="text-sm text-ancient-cream/50">{{ selectedCase.dreamer }}</p>
          </div>
          <button @click="selectedCase = null" class="text-2xl text-ancient-cream/60 hover:text-ancient-cream">✕</button>
        </div>

        <!-- 背景 -->
        <div class="mb-6">
          <h4 class="text-sm font-bold text-ancient-gold/70 mb-2 flex items-center">
            <span class="mr-2">📋</span> 背景
          </h4>
          <div class="p-4 rounded-lg bg-ancient-purple/30">
            <p class="text-ancient-cream/80">{{ selectedCase.background }}</p>
          </div>
        </div>

        <!-- 梦境内容 -->
        <div class="mb-6">
          <h4 class="text-sm font-bold text-ancient-gold/70 mb-2 flex items-center">
            <span class="mr-2">🌙</span> 梦境内容
          </h4>
          <div class="p-4 rounded-lg bg-purple-900/30 border border-purple-500/30 italic text-ancient-cream/90">
            {{ selectedCase.dream }}
          </div>
        </div>

        <!-- 分析解读 -->
        <div class="mb-6">
          <h4 class="text-sm font-bold text-ancient-gold/70 mb-2 flex items-center">
            <span class="mr-2">🔮</span> 分析解读
          </h4>
          <div class="p-4 rounded-lg bg-ancient-purple/30">
            <p class="text-ancient-cream/80 leading-relaxed whitespace-pre-wrap">{{ selectedCase.analysis }}</p>
          </div>
        </div>

        <!-- 意义 -->
        <div v-if="selectedCase.significance" class="mb-6">
          <h4 class="text-sm font-bold text-ancient-gold/70 mb-2 flex items-center">
            <span class="mr-2">⭐</span> 意义
          </h4>
          <div class="p-4 rounded-lg bg-blue-900/20 border border-blue-500/30">
            <p class="text-blue-200/80">{{ selectedCase.significance }}</p>
          </div>
        </div>

        <!-- 来源 -->
        <div v-if="selectedCase.source" class="text-right">
          <span class="text-xs text-ancient-cream/40">📖 {{ selectedCase.source }}</span>
        </div>

        <!-- 相关案例 -->
        <div class="mt-6 pt-6 border-t border-ancient-gold/20">
          <h4 class="text-sm font-bold text-ancient-cream/70 mb-3">相关推荐</h4>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="c in getRelatedCases(selectedCase)"
              :key="c.id"
              @click="selectedCase = c"
              class="px-3 py-1.5 text-xs rounded-full bg-white/10 text-ancient-cream/70 hover:bg-white/20 transition-all"
            >
              {{ c.icon }} {{ c.title }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { freudianCases, celebrityDreams, literaryDreams, historicalDreams, getRandomCases } from '../data/celebrityDreams'

const activeCategory = ref('all')
const selectedCase = ref(null)

const categories = [
  { value: 'all', label: '全部', icon: '✨' },
  { value: 'freudian', label: '弗洛伊德', icon: '📚' },
  { value: 'celebrity', label: '名人', icon: '🌟' },
  { value: 'literary', label: '文学', icon: '📖' },
  { value: 'historical', label: '历史', icon: '🏛️' }
]

const randomCases = computed(() => getRandomCases(5))

function getRelatedCases(currentCase) {
  const allCases = [...freudianCases, ...celebrityDreams, ...literaryDreams, ...historicalDreams]
  return allCases
    .filter(c => c.id !== currentCase.id && c.category === currentCase.category)
    .slice(0, 3)
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

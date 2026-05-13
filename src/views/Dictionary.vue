<template>
  <div class="dictionary-page max-w-5xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gradient-gold mb-2">🔮 梦境词典</h1>
      <p class="text-ancient-cream/60">收录50+常见梦境的专业解析</p>
    </div>

    <!-- 搜索和筛选 -->
    <div class="mb-8 flex flex-wrap gap-4">
      <div class="flex-1 min-w-[200px]">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="搜索梦境关键词..."
          class="input-ancient w-full px-4 py-3 rounded-xl"
        />
      </div>
      <div class="flex gap-2 flex-wrap">
        <button
          v-for="cat in ['全部', ...categories]"
          :key="cat"
          @click="selectedCategory = cat"
          class="px-4 py-2 rounded-lg text-sm transition-all"
          :class="selectedCategory === cat 
            ? 'bg-ancient-gold text-ancient-black' 
            : 'bg-ancient-purple/50 text-ancient-cream/70 hover:bg-ancient-purple'"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- 模式切换 -->
    <div class="mb-6 flex justify-center">
      <div class="inline-flex rounded-full p-1 bg-ancient-purple/50 golden-border">
        <button
          v-for="mode in viewModes"
          :key="mode.value"
          @click="viewMode = mode.value"
          class="px-6 py-2 rounded-full text-sm transition-all"
          :class="viewMode === mode.value 
            ? 'bg-ancient-gold text-ancient-black' 
            : 'text-ancient-cream/70'"
        >
          {{ mode.icon }} {{ mode.label }}
        </button>
      </div>
    </div>

    <!-- 梦境列表 -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="dream in filteredDreams"
        :key="dream.key"
        @click="selectedDream = dream"
        class="p-6 rounded-xl golden-border bg-ancient-purple/30 cursor-pointer card-ancient"
        :class="{ 'ring-2 ring-ancient-gold': selectedDream?.key === dream.key }"
      >
        <div class="flex justify-between items-start mb-3">
          <h3 class="text-lg font-bold text-ancient-gold">{{ dream.key }}</h3>
          <span class="px-2 py-1 text-xs rounded-full bg-ancient-gold/20 text-ancient-gold">
            {{ dream.category }}
          </span>
        </div>
        
        <div class="text-sm text-ancient-cream/60">
          <div v-if="viewMode === 'freudian'">
            {{ dream.freudian.symbol }}：{{ dream.freudian.analysis.slice(0, 80) }}...
          </div>
          <div v-else>
            {{ dream.mystical.meaning }}，{{ dream.mystical.fortune === '吉' ? '大吉' : dream.mystical.fortune === '凶' ? '需注意' : dream.mystical.fortune }}
          </div>
        </div>

        <button
          @click.stop="toggleFavorite(dream.key)"
          class="mt-3 text-sm transition-colors"
          :class="isFavorite(dream.key) ? 'text-ancient-gold' : 'text-ancient-cream/40 hover:text-ancient-cream'"
        >
          {{ isFavorite(dream.key) ? '★ 已收藏' : '☆ 收藏' }}
        </button>
      </div>
    </div>

    <!-- 详情弹窗 -->
    <div v-if="selectedDream" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div class="max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8 rounded-2xl golden-border golden-glow bg-ancient-deep-purple">
        <div class="flex justify-between items-start mb-6">
          <div>
            <h2 class="text-2xl font-bold text-ancient-gold">{{ selectedDream.key }}</h2>
            <span class="px-3 py-1 text-sm rounded-full bg-ancient-gold/20 text-ancient-gold mt-2 inline-block">
              {{ selectedDream.category }}
            </span>
          </div>
          <button
            @click="selectedDream = null"
            class="text-2xl text-ancient-cream/60 hover:text-ancient-cream"
          >
            ✕
          </button>
        </div>

        <!-- 弗洛伊德派解读 -->
        <div v-if="viewMode === 'freudian'" class="space-y-6">
          <div class="p-4 rounded-xl bg-ancient-purple/30">
            <h4 class="font-bold text-ancient-gold mb-2">🧠 梦境象征</h4>
            <p class="text-ancient-cream/80">{{ selectedDream.freudian.symbol }}</p>
            <p class="text-ancient-cream/70 mt-2">{{ selectedDream.freudian.analysis }}</p>
          </div>

          <div class="p-4 rounded-xl bg-ancient-purple/30">
            <h4 class="font-bold text-ancient-gold mb-2">💔 童年创伤关联</h4>
            <p class="text-ancient-cream/70">{{ selectedDream.freudian.trauma }}</p>
          </div>

          <div class="p-4 rounded-xl bg-ancient-purple/30">
            <h4 class="font-bold text-ancient-gold mb-2">🔥 压抑欲望</h4>
            <p class="text-ancient-cream/70">{{ selectedDream.freudian.desire }}</p>
          </div>

          <div class="p-4 rounded-xl bg-ancient-purple/30">
            <h4 class="font-bold text-ancient-gold mb-2">💡 整体意义</h4>
            <p class="text-ancient-cream/70">{{ selectedDream.freudian.meaning }}</p>
          </div>
        </div>

        <!-- 玄学派解读 -->
        <div v-if="viewMode === 'mystical'" class="space-y-6">
          <div class="p-4 rounded-xl bg-ancient-purple/30">
            <h4 class="font-bold text-ancient-gold mb-2">📜 传统释义</h4>
            <p class="text-ancient-cream/80">{{ selectedDream.mystical.meaning }}</p>
          </div>

          <div class="p-4 rounded-xl bg-ancient-purple/30">
            <h4 class="font-bold text-ancient-gold mb-2">
              {{ selectedDream.mystical.fortune === '吉' ? '🟢' : selectedDream.mystical.fortune === '凶' ? '🔴' : '🟡' }}
              吉凶判断
            </h4>
            <p class="text-ancient-cream/80 text-lg">{{ selectedDream.mystical.fortune }}</p>
          </div>

          <div class="p-4 rounded-xl bg-ancient-purple/30">
            <h4 class="font-bold text-ancient-gold mb-2">🧭 风水方位</h4>
            <p class="text-ancient-cream/70">{{ selectedDream.mystical.direction }}</p>
          </div>

          <div class="p-4 rounded-xl bg-ancient-purple/30">
            <h4 class="font-bold text-ancient-gold mb-2">📝 特别注释</h4>
            <p class="text-ancient-cream/70">{{ selectedDream.mystical.note }}</p>
          </div>
        </div>

        <div class="mt-6 flex justify-between">
          <button
            @click="toggleFavorite(selectedDream.key)"
            class="px-6 py-2 rounded-lg transition-all"
            :class="isFavorite(selectedDream.key) 
              ? 'bg-ancient-gold text-ancient-black' 
              : 'bg-ancient-gold/20 text-ancient-gold'"
          >
            {{ isFavorite(selectedDream.key) ? '★ 已收藏' : '☆ 收藏' }}
          </button>
          <router-link
            :to="{ path: '/interpret', query: { mode: viewMode, dream: selectedDream.key }}"
            class="px-6 py-2 rounded-lg bg-ancient-gold text-ancient-black font-medium hover:bg-ancient-dark-gold transition-colors"
          >
            🔮 AI深度解读
          </router-link>
        </div>
      </div>
    </div>

    <!-- 无结果提示 -->
    <div v-if="filteredDreams.length === 0" class="text-center py-16">
      <div class="text-5xl mb-4">🔍</div>
      <p class="text-ancient-cream/60">没有找到匹配的梦境</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAppStore } from '../stores/app'
import { dreamDictionary, categories } from '../data/dreams'

const store = useAppStore()

const searchQuery = ref('')
const selectedCategory = ref('全部')
const viewMode = ref('freudian')
const selectedDream = ref(null)

const viewModes = [
  { value: 'freudian', label: '弗洛伊德派', icon: '🧠' },
  { value: 'mystical', label: '玄学派', icon: '🔮' }
]

const filteredDreams = computed(() => {
  let result = dreamDictionary
  
  if (selectedCategory.value !== '全部') {
    result = result.filter(d => d.category === selectedCategory.value)
  }
  
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(d => 
      d.key.toLowerCase().includes(query) ||
      d.freudian.analysis.toLowerCase().includes(query) ||
      d.mystical.meaning.toLowerCase().includes(query)
    )
  }
  
  return result
})

function isFavorite(key) {
  return store.favorites.includes(key)
}

async function toggleFavorite(key) {
  await store.toggleFavorite(key)
}
</script>

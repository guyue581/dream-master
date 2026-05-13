<template>
  <div class="wordcloud-page max-w-5xl mx-auto">
    <!-- 页面标题 -->
    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold text-gradient-gold mb-3">☁️ 梦境词云</h1>
      <p class="text-ancient-cream/60">可视化你的潜意识世界，发现反复出现的符号与主题</p>
    </div>

    <!-- 控制面板 -->
    <div class="mb-6 p-4 rounded-xl golden-border bg-ancient-purple/30 flex flex-wrap gap-4 items-center justify-center">
      <!-- 时间范围 -->
      <div class="flex items-center gap-2">
        <label class="text-sm text-ancient-cream/70">时间范围：</label>
        <select
          v-model="selectedPeriod"
          class="input-ancient px-3 py-1 rounded-lg text-sm"
        >
          <option :value="7">最近7天</option>
          <option :value="30">最近30天</option>
          <option :value="90">最近90天</option>
          <option :value="365">全部</option>
        </select>
      </div>
      
      <!-- 词云类型 -->
      <div class="flex items-center gap-2">
        <label class="text-sm text-ancient-cream/70">显示模式：</label>
        <select
          v-model="displayMode"
          class="input-ancient px-3 py-1 rounded-lg text-sm"
        >
          <option value="spiral">螺旋布局</option>
          <option value="grid">网格布局</option>
          <option value="list">列表模式</option>
        </select>
      </div>
      
      <!-- 关键词数量 -->
      <div class="flex items-center gap-2">
        <label class="text-sm text-ancient-cream/70">显示数量：</label>
        <select
          v-model="keywordLimit"
          class="input-ancient px-3 py-1 rounded-lg text-sm"
        >
          <option :value="15">15个</option>
          <option :value="25">25个</option>
          <option :value="40">40个</option>
          <option :value="60">60个</option>
        </select>
      </div>
      
      <!-- 导出按钮 -->
      <button
        @click="exportWordCloud"
        class="px-4 py-1.5 rounded-lg bg-ancient-gold/20 text-ancient-gold hover:bg-ancient-gold/30 transition-all text-sm"
      >
        📥 导出词云
      </button>
    </div>

    <!-- 主要词云展示 -->
    <div class="mb-8 p-6 rounded-2xl golden-border golden-glow bg-ancient-purple/30">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold text-ancient-gold flex items-center">
          <span class="text-2xl mr-2">✨</span>
          关键词云
        </h2>
        <span class="text-sm text-ancient-cream/50">
          共 {{ keywords.length }} 个关键词
        </span>
      </div>
      
      <!-- 词云容器 -->
      <div class="wordcloud-container min-h-[400px] flex items-center justify-center">
        <!-- SVG词云 -->
        <div v-if="displayMode === 'spiral' && keywords.length > 0" class="w-full">
          <svg
            ref="svgWordCloud"
            width="100%"
            height="400"
            viewBox="0 0 800 400"
            style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 12px;"
          >
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            <!-- 词云文字 -->
            <g v-for="(item, index) in layoutKeywords" :key="item.word">
              <text
                :x="item.x"
                :y="item.y"
                :font-size="item.fontSize"
                :fill="item.color"
                :opacity="item.opacity"
                text-anchor="middle"
                dominant-baseline="middle"
                style="cursor: pointer; user-select: none;"
                @click="showKeywordDetail(item)"
                @mouseenter="hoveredKeyword = item"
                @mouseleave="hoveredKeyword = null"
              >
                {{ item.word }}
              </text>
            </g>
          </svg>
        </div>
        
        <!-- 网格布局 -->
        <div v-else-if="displayMode === 'grid' && keywords.length > 0" 
             class="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 w-full">
          <div
            v-for="item in layoutKeywords"
            :key="item.word"
            class="text-center p-3 rounded-lg bg-black/20 hover:bg-black/40 transition-all cursor-pointer"
            @click="showKeywordDetail(item)"
          >
            <div
              class="text-2xl mb-1"
              :style="{ fontSize: Math.max(14, item.fontSize) + 'px', color: item.color }"
            >
              {{ item.word }}
            </div>
            <div class="text-xs text-ancient-cream/50">×{{ item.count }}</div>
          </div>
        </div>
        
        <!-- 列表模式 -->
        <div v-else-if="displayMode === 'list' && keywords.length > 0" class="w-full">
          <div class="space-y-2">
            <div
              v-for="(item, index) in layoutKeywords"
              :key="item.word"
              class="flex items-center gap-4 p-3 rounded-lg bg-black/20 hover:bg-black/40 transition-all cursor-pointer"
              @click="showKeywordDetail(item)"
            >
              <span class="w-8 h-8 flex items-center justify-center rounded-full bg-ancient-gold/20 text-ancient-gold font-bold">
                {{ index + 1 }}
              </span>
              <span
                class="text-xl font-bold"
                :style="{ color: item.color }"
              >
                {{ item.word }}
              </span>
              <div class="flex-1 h-2 bg-black/30 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all"
                  :style="{
                    width: (item.weight / maxWeight * 100) + '%',
                    backgroundColor: item.color
                  }"
                />
              </div>
              <span class="text-sm text-ancient-cream/60">出现 {{ item.count }} 次</span>
            </div>
          </div>
        </div>
        
        <!-- 空状态 -->
        <div v-else class="text-center py-20 text-ancient-cream/50">
          <div class="text-6xl mb-4">☁️</div>
          <p class="text-xl mb-2">暂无关键词数据</p>
          <p class="text-sm">记录更多梦境来生成你的专属词云</p>
        </div>
      </div>
    </div>

    <!-- 热门关键词排行 -->
    <div v-if="hotKeywords.length > 0" class="mb-8 p-6 rounded-2xl golden-border golden-glow bg-ancient-purple/30">
      <h2 class="text-xl font-bold text-ancient-gold mb-4 flex items-center">
        <span class="text-2xl mr-2">🏆</span>
        热门关键词 TOP10
      </h2>
      
      <div class="flex flex-wrap gap-2">
        <div
          v-for="(item, index) in hotKeywords"
          :key="item.word"
          class="flex items-center gap-2 px-4 py-2 rounded-full"
          :class="index < 3 ? 'bg-ancient-gold/30' : 'bg-black/20'"
        >
          <span
            class="font-bold"
            :class="index === 0 ? 'text-2xl' : index === 1 ? 'text-xl' : index === 2 ? 'text-lg' : 'text-base'"
            :style="{ color: getRankColor(index) }"
          >
            {{ item.word }}
          </span>
          <span class="text-xs text-ancient-cream/50">×{{ item.count }}</span>
        </div>
      </div>
    </div>

    <!-- 月度对比 -->
    <div v-if="monthlyData.length > 1" class="mb-8 p-6 rounded-2xl golden-border golden-glow bg-ancient-purple/30">
      <h2 class="text-xl font-bold text-ancient-gold mb-4 flex items-center">
        <span class="text-2xl mr-2">📅</span>
        月度词云对比
      </h2>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          v-for="month in monthlyData"
          :key="month.month"
          class="p-4 rounded-xl bg-black/20"
        >
          <div class="text-center mb-3">
            <span class="text-lg font-bold text-ancient-gold">{{ month.month }}</span>
            <span class="text-sm text-ancient-cream/50 ml-2">{{ month.dreamCount }}个梦境</span>
          </div>
          
          <div class="flex flex-wrap gap-1 justify-center">
            <span
              v-for="(keyword, index) in month.wordCloudData.slice(0, 8)"
              :key="keyword.word"
              class="px-2 py-1 text-xs rounded"
              :style="{ backgroundColor: keyword.color + '30', color: keyword.color }"
            >
              {{ keyword.word }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- 关键词详情弹窗 -->
    <div
      v-if="selectedKeyword"
      class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
      @click.self="selectedKeyword = null"
    >
      <div class="bg-ancient-purple/95 rounded-2xl p-6 max-w-md w-full golden-border">
        <div class="text-center mb-4">
          <span
            class="text-5xl font-bold"
            :style="{ color: selectedKeyword.color }"
          >
            {{ selectedKeyword.word }}
          </span>
        </div>
        
        <div class="text-center mb-4">
          <div class="text-2xl text-ancient-gold">出现 {{ selectedKeyword.count }} 次</div>
          <div class="text-sm text-ancient-cream/60 mt-1">
            权重值: {{ selectedKeyword.weight }}
          </div>
        </div>
        
        <div v-if="relatedKeywords.length > 0" class="mb-4">
          <h4 class="text-sm text-ancient-cream/70 mb-2">关联关键词：</h4>
          <div class="flex flex-wrap gap-1">
            <span
              v-for="kw in relatedKeywords.slice(0, 6)"
              :key="kw.word"
              class="px-2 py-1 text-xs rounded bg-black/30 text-ancient-cream/70"
            >
              {{ kw.word }}
            </span>
          </div>
        </div>
        
        <button
          @click="selectedKeyword = null"
          class="w-full mt-4 px-4 py-2 rounded-lg bg-ancient-gold/20 text-ancient-gold hover:bg-ancient-gold/30 transition-all"
        >
          关闭
        </button>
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
import { ref, computed, onMounted, watch, nextTick } from 'vue';
import { useAppStore } from '../stores/app.js';
import {
  extractKeywordsFromDreams,
  generateWordCloudData,
  generateMonthlyWordClouds,
  analyzeKeywordAssociations,
  getHotDreamKeywords
} from '../utils/wordCloud.js';

const store = useAppStore();

// 状态
const selectedPeriod = ref(30);
const displayMode = ref('spiral');
const keywordLimit = ref(25);
const hoveredKeyword = ref(null);
const selectedKeyword = ref(null);
const svgWordCloud = ref(null);

// 计算属性
const keywords = computed(() => {
  return extractKeywordsFromDreams(store.history, selectedPeriod.value);
});

const layoutKeywords = computed(() => {
  const data = generateWordCloudData(keywords.value);
  return data.slice(0, keywordLimit.value).map((item, index) => {
    // 螺旋布局位置计算
    if (displayMode.value === 'spiral') {
      const centerX = 400;
      const centerY = 200;
      const angle = index * 0.5;
      const radius = Math.min(index * 12, 180);
      
      return {
        ...item,
        x: centerX + radius * Math.cos(angle) - item.fontSize,
        y: centerY + radius * Math.sin(angle) + item.fontSize / 3,
        opacity: 0.5 + (item.normalizedWeight || 0.5) * 0.5
      };
    }
    return {
      ...item,
      opacity: 0.5 + (item.normalizedWeight || 0.5) * 0.5
    };
  });
});

const maxWeight = computed(() => {
  return Math.max(...layoutKeywords.value.map(k => k.weight), 1);
});

const hotKeywords = computed(() => {
  return getHotDreamKeywords(store.history, 10);
});

const monthlyData = computed(() => {
  return generateMonthlyWordClouds(store.history, 3);
});

const relatedKeywords = computed(() => {
  if (!selectedKeyword.value) return [];
  return analyzeKeywordAssociations(store.history, selectedKeyword.value.word);
});

// 方法
function showKeywordDetail(keyword) {
  selectedKeyword.value = keyword;
}

function getRankColor(index) {
  const colors = ['#FFD700', '#C0C0C0', '#CD7F32', '#9B59B6', '#3498DB'];
  return colors[index] || '#F5E6D3';
}

function exportWordCloud() {
  // 生成并下载词云图片
  if (svgWordCloud.value) {
    const svgData = new XMLSerializer().serializeToString(svgWordCloud.value);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    canvas.width = 800;
    canvas.height = 400;
    
    img.onload = () => {
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      
      const link = document.createElement('a');
      link.download = '梦境词云.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  }
}

// 生命周期
onMounted(async () => {
  await store.loadSettings();
});
</script>

<style scoped>
.wordcloud-container {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.gradient-bg {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}
</style>

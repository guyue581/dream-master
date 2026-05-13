<template>
  <div class="history-page max-w-4xl mx-auto">
    <div class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gradient-gold mb-2">📜 解梦历史</h1>
        <p class="text-ancient-cream/60">记录你的每一次梦境探索</p>
      </div>
      <button
        v-if="history.length > 0"
        @click="confirmClearHistory"
        class="px-4 py-2 text-sm rounded-lg bg-red-900/30 text-red-300 hover:bg-red-900/50 transition-colors"
      >
        清空全部
      </button>
    </div>

    <!-- 历史列表 -->
    <div v-if="history.length > 0" class="space-y-4">
      <div
        v-for="item in history"
        :key="item.id"
        class="p-6 rounded-xl golden-border bg-ancient-purple/30 card-ancient"
      >
        <div class="flex justify-between items-start mb-4">
          <div class="flex-1">
            <div class="flex items-center gap-3 mb-2">
              <span class="px-2 py-1 text-xs rounded-full" 
                :class="getModeClass(item.mode)">
                {{ getModeLabel(item.mode) }}
              </span>
              <span class="text-sm text-ancient-cream/50">
                {{ formatDate(item.dreamDate || item.createdAt) }}
              </span>
            </div>
            <p class="text-ancient-cream/90 line-clamp-2">{{ item.dream }}</p>
          </div>
          <button
            @click="deleteHistoryItem(item.id)"
            class="ml-4 text-ancient-cream/40 hover:text-red-400 transition-colors"
          >
            🗑️
          </button>
        </div>

        <div class="p-4 rounded-lg bg-ancient-deep-purple/50">
          <p class="text-sm text-ancient-cream/70 line-clamp-3">{{ item.interpretation }}</p>
        </div>

        <div v-if="item.keywords?.length > 0" class="mt-3 flex flex-wrap gap-2">
          <span
            v-for="kw in item.keywords"
            :key="kw"
            class="px-2 py-1 text-xs rounded-full bg-ancient-gold/10 text-ancient-gold/70"
          >
            {{ kw }}
          </span>
        </div>

        <div class="mt-4 flex justify-end gap-2">
          <button
            @click="goToImageGenerator(item)"
            class="px-4 py-2 text-sm rounded-lg bg-purple-900/30 text-purple-300 hover:bg-purple-900/50 transition-all"
          >
            🎨 生成配图
          </button>
          <button
            @click="viewDetail(item)"
            class="px-4 py-2 text-sm rounded-lg bg-ancient-gold/10 text-ancient-gold hover:bg-ancient-gold/20 transition-all"
          >
            查看详情
          </button>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else class="text-center py-20">
      <div class="text-6xl mb-6">📭</div>
      <h3 class="text-xl text-ancient-cream/60 mb-4">暂无解梦记录</h3>
      <p class="text-ancient-cream/40 mb-8">开始你的梦境探索之旅吧</p>
      <router-link
        to="/interpret"
        class="btn-ancient inline-block px-8 py-3 bg-gradient-to-r from-ancient-gold to-ancient-dark-gold text-ancient-black font-bold rounded-full"
      >
        开始解梦 →
      </router-link>
    </div>

    <!-- 详情弹窗 -->
    <div v-if="detailItem" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div class="max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 rounded-2xl golden-border golden-glow bg-ancient-deep-purple">
        <div class="flex justify-between items-start mb-6">
          <div>
            <h2 class="text-xl font-bold text-ancient-gold">梦境详情</h2>
            <p class="text-sm text-ancient-cream/50 mt-1">{{ formatDate(detailItem.dreamDate || detailItem.createdAt) }}</p>
          </div>
          <button
            @click="detailItem = null"
            class="text-2xl text-ancient-cream/60 hover:text-ancient-cream"
          >
            ✕
          </button>
        </div>

        <div class="mb-6">
          <h4 class="text-sm font-bold text-ancient-gold/70 mb-2">梦境描述</h4>
          <div class="p-4 rounded-lg bg-ancient-purple/30">
            <p class="text-ancient-cream/90 whitespace-pre-wrap">{{ detailItem.dream }}</p>
          </div>
        </div>

        <div class="mb-6">
          <h4 class="text-sm font-bold text-ancient-gold/70 mb-2">完整解读</h4>
          <div class="p-4 rounded-lg bg-ancient-purple/30">
            <p class="text-ancient-cream/80 whitespace-pre-wrap leading-relaxed">{{ detailItem.interpretation }}</p>
          </div>
        </div>

        <div class="flex justify-end gap-3">
          <button
            @click="deleteHistoryItem(detailItem.id); detailItem = null"
            class="px-4 py-2 text-red-400 hover:text-red-300"
          >
            删除记录
          </button>
          <button
            @click="detailItem = null"
            class="px-6 py-2 bg-ancient-gold text-ancient-black rounded-lg hover:bg-ancient-dark-gold"
          >
            关闭
          </button>
        </div>
      </div>
    </div>

    <!-- 确认清空弹窗 -->
    <div v-if="showClearConfirm" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div class="p-8 rounded-2xl golden-border bg-ancient-deep-purple max-w-sm w-full mx-4">
        <h3 class="text-xl font-bold text-ancient-gold mb-4">确认清空</h3>
        <p class="text-ancient-cream/70 mb-6">确定要清空所有解梦历史记录吗？此操作不可恢复。</p>
        <div class="flex justify-end gap-3">
          <button
            @click="showClearConfirm = false"
            class="px-4 py-2 text-ancient-cream/60"
          >
            取消
          </button>
          <button
            @click="clearAllHistory"
            class="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            确认清空
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/app'
import { formatDate, getModeLabel, getModeClass } from '../utils/format'

const router = useRouter()
const store = useAppStore()
const detailItem = ref(null)
const showClearConfirm = ref(false)

// 使用 computed 实时同步 store.history
const history = computed(() => store.history || [])

onMounted(async () => {
  try {
    await store.loadSettings()
  } catch (e) {
    console.error('加载设置失败:', e)
  }
})

async function deleteHistoryItem(id) {
  await store.deleteHistory(id)
}

function confirmClearHistory() {
  showClearConfirm.value = true
}

async function clearAllHistory() {
  await store.clearHistory()
  showClearConfirm.value = false
}

function viewDetail(item) {
  detailItem.value = item
}

function goToImageGenerator(item) {
  // 将梦境描述存储到localStorage，供ImageGenerator页面使用
  localStorage.setItem('pendingDreamImage', item.dream)
  router.push('/image-generator')
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

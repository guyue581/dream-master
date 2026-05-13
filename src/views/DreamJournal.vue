<template>
  <div class="dream-journal-page max-w-4xl mx-auto">
    <div class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gradient-gold mb-2">📔 我的梦境</h1>
        <p class="text-ancient-cream/60">记录每一个神秘的夜晚</p>
      </div>
      <button
        @click="$router.push('/interpret')"
        class="btn-ancient px-6 py-3 bg-gradient-to-r from-ancient-gold to-ancient-dark-gold text-ancient-black font-bold rounded-full"
      >
        ✨ 记录新梦境
      </button>
    </div>

    <!-- 日期搜索 -->
    <div class="mb-6 p-4 rounded-xl golden-border bg-ancient-purple/30">
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-2">
          <label class="text-sm text-ancient-cream/70">选择日期：</label>
          <input
            type="date"
            v-model="selectedDate"
            class="input-ancient px-4 py-2 rounded-lg"
          />
        </div>
        <button
          @click="searchByDate"
          class="px-4 py-2 rounded-lg bg-ancient-gold/20 text-ancient-gold hover:bg-ancient-gold/30 transition-all"
        >
          🔍 搜索
        </button>
        <button
          v-if="selectedDate"
          @click="clearSearch"
          class="px-4 py-2 text-ancient-cream/50 hover:text-ancient-cream"
        >
          清除筛选
        </button>
      </div>
      
      <!-- 标签筛选 -->
      <div class="mt-4 pt-4 border-t border-ancient-gold/10">
        <div class="flex items-center gap-4 mb-3">
          <label class="text-sm text-ancient-cream/70">🏷️ 标签筛选：</label>
          <div class="flex gap-2">
            <button
              @click="tagFilterMode = 'any'"
              :class="['px-3 py-1 text-xs rounded-lg transition-all', tagFilterMode === 'any' ? 'bg-ancient-gold text-ancient-black' : 'bg-white/10 text-ancient-cream/60']"
            >
              包含任意
            </button>
            <button
              @click="tagFilterMode = 'all'"
              :class="['px-3 py-1 text-xs rounded-lg transition-all', tagFilterMode === 'all' ? 'bg-ancient-gold text-ancient-black' : 'bg-white/10 text-ancient-cream/60']"
            >
              包含全部
            </button>
          </div>
          <button
            v-if="activeTagFilters.length > 0"
            @click="activeTagFilters = []"
            class="px-3 py-1 text-xs text-ancient-cream/50 hover:text-ancient-cream"
          >
            清除
          </button>
        </div>
        <div class="flex gap-2 mb-2">
          <input
            v-model="tagSearchInput"
            type="text"
            placeholder="输入关键词搜索标签..."
            class="flex-1 px-3 py-1.5 text-sm rounded-lg bg-ancient-purple/50 text-ancient-cream border border-ancient-gold/20 focus:border-ancient-gold/50 outline-none"
          />
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="tag in filteredTags"
            :key="tag.id"
            @click="toggleTagFilter(tag.id)"
            class="px-3 py-1.5 text-xs rounded-full transition-all flex items-center gap-1"
            :style="{
              backgroundColor: activeTagFilters.includes(tag.id) ? tag.color + '30' : 'rgba(255,255,255,0.1)',
              borderColor: activeTagFilters.includes(tag.id) ? tag.color : 'transparent',
              color: activeTagFilters.includes(tag.id) ? tag.color : 'rgba(245,230,211,0.6)'
            }"
          >
            {{ tag.icon }} {{ tag.name }}
          </button>
        </div>
      </div>
    </div>

    <!-- 日记页面标签切换 -->
    <div class="flex gap-2 mb-6">
      <button
        @click="activeTab = 'calendar'"
        :class="['px-4 py-2 rounded-lg text-sm transition-all', activeTab === 'calendar' ? 'bg-ancient-gold text-ancient-black' : 'bg-white/10 text-ancient-cream/60']"
      >
        📅 日历
      </button>
      <button
        @click="activeTab = 'stats'"
        :class="['px-4 py-2 rounded-lg text-sm transition-all', activeTab === 'stats' ? 'bg-ancient-gold text-ancient-black' : 'bg-white/10 text-ancient-cream/60']"
      >
        📊 统计
      </button>
    </div>

    <!-- 日历视图 -->
    <div v-if="activeTab === 'calendar'" class="mb-8 p-6 rounded-xl golden-border golden-glow bg-ancient-purple/30">
      <div class="flex justify-between items-center mb-4">
        <button
          @click="prevMonth"
          class="text-2xl text-ancient-gold/60 hover:text-ancient-gold transition-colors"
        >
          ◀
        </button>
        <h2 class="text-xl font-bold text-ancient-gold">{{ currentYear }}年 {{ currentMonth + 1 }}月</h2>
        <button
          @click="nextMonth"
          class="text-2xl text-ancient-gold/60 hover:text-ancient-gold transition-colors"
        >
          ▶
        </button>
      </div>

      <!-- 星期标题 -->
      <div class="grid grid-cols-7 gap-1 mb-2">
        <div
          v-for="day in ['日', '一', '二', '三', '四', '五', '六']"
          :key="day"
          class="text-center text-sm text-ancient-gold/60 py-2"
        >
          {{ day }}
        </div>
      </div>

      <!-- 日历格子 -->
      <div class="grid grid-cols-7 gap-1">
        <div
          v-for="(day, index) in calendarDays"
          :key="index"
          @click="day && selectDate(day)"
          class="calendar-cell p-2 rounded-lg min-h-[60px] cursor-pointer transition-all"
          :class="getDayClass(day)"
        >
          <template v-if="day">
            <div class="text-center text-sm" :class="isToday(day) ? 'text-ancient-gold font-bold' : 'text-ancient-cream/80'">
              {{ day.getDate() }}
            </div>
            <div v-if="getDreamsForDay(day).length > 0" class="mt-1">
              <div
                v-for="(dream, i) in getDreamsForDay(day).slice(0, 2)"
                :key="i"
                class="text-xs text-center truncate px-1 py-0.5 rounded bg-ancient-gold/20 text-ancient-gold/80"
              >
                {{ dream.mode === 'freudian' ? '🧠' : dream.mode === 'jungian' ? '🏛️' : '🔮' }}
              </div>
              <div v-if="getDreamsForDay(day).length > 2" class="text-xs text-center text-ancient-gold/50">
                +{{ getDreamsForDay(day).length - 2 }}
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>

    <!-- 选中日期的梦境列表 -->
    <div v-if="selectedDayDreams.length > 0" class="mb-8">
      <h3 class="text-xl font-bold text-ancient-gold mb-4 flex items-center">
        <span class="text-2xl mr-2">📅</span>
        {{ formatSelectedDate }}
      </h3>
      <div class="space-y-4">
        <div
          v-for="dream in selectedDayDreams"
          :key="dream.id"
          class="p-6 rounded-xl golden-border bg-ancient-purple/30 card-ancient"
        >
          <div class="flex justify-between items-start mb-4">
            <div class="flex items-center gap-3">
              <span class="px-3 py-1 text-sm rounded-full"
                :class="getModeClass(dream.mode)">
                {{ getModeLabel(dream.mode) }}
              </span>
              <span class="text-sm text-ancient-cream/50">
                {{ formatDate(getDreamDate(dream)) }} {{ formatTime(getDreamDate(dream)) }}
              </span>
            </div>
            <button
              @click="deleteDream(dream.id)"
              class="text-ancient-cream/40 hover:text-red-400 transition-colors"
            >
              🗑️
            </button>
          </div>

          <p class="text-ancient-cream/90 mb-4 whitespace-pre-wrap">{{ dream.dream }}</p>

          <div v-if="dream.keywords?.length > 0" class="mb-4 flex flex-wrap gap-2">
            <span
              v-for="kw in dream.keywords"
              :key="kw"
              class="px-3 py-1 text-xs rounded-full bg-ancient-gold/10 text-ancient-gold/80 border border-ancient-gold/20"
            >
              {{ kw }}
            </span>
          </div>
          
          <!-- 梦境标签 -->
          <div class="mb-4 flex flex-wrap gap-2 items-center">
            <button
              v-if="dream.tags && dream.tags.length > 0"
              v-for="tagId in dream.tags"
              :key="tagId"
              class="px-2 py-1 text-xs rounded-full flex items-center gap-1"
              :style="{ backgroundColor: getTagStyle(tagId).bg, color: getTagStyle(tagId).color }"
            >
              {{ getTagIcon(tagId) }} {{ getTagName(tagId) }}
            </button>
            <button
              @click="openTagSelector(dream)"
              class="px-2 py-1 text-xs rounded-full bg-white/10 text-ancient-cream/50 hover:bg-white/20 transition-all flex items-center gap-1"
            >
              <span>+</span> 标签
            </button>
          </div>

          <div class="p-4 rounded-lg bg-ancient-deep-purple/50">
            <p class="text-sm text-ancient-cream/70 line-clamp-3">{{ dream.interpretation }}</p>
          </div>

          <div class="mt-4 flex justify-end">
            <button
              @click="viewDetail(dream)"
              class="px-4 py-2 text-sm rounded-lg bg-ancient-gold/10 text-ancient-gold hover:bg-ancient-gold/20 transition-all"
            >
              查看详情 →
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else-if="selectedDate && activeTab === 'calendar'" class="text-center py-12">
      <div class="text-5xl mb-4">🌙</div>
      <p class="text-ancient-cream/50">这一天还没有记录梦境</p>
    </div>

    <!-- 统计视图 -->
    <div v-if="activeTab === 'stats'" class="mb-8">
      <DreamStats :history="allDreams" />
    </div>



    <!-- 详情弹窗 -->
    <div v-if="detailItem" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div class="max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 rounded-2xl golden-border golden-glow bg-ancient-deep-purple">
        <div class="flex justify-between items-start mb-6">
          <div>
            <h2 class="text-xl font-bold text-ancient-gold">梦境详情</h2>
            <p class="text-sm text-ancient-cream/50 mt-1">{{ formatDate(detailItem.createdAt) }}</p>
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

        <div class="flex justify-end">
          <button
            @click="detailItem = null"
            class="px-6 py-2 bg-ancient-gold text-ancient-black rounded-lg hover:bg-ancient-dark-gold"
          >
            关闭
          </button>
        </div>
      </div>
    </div>

    <!-- 标签选择器弹窗 -->
    <div v-if="showTagSelector" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div class="max-w-lg w-full max-h-[80vh] overflow-y-auto p-6 rounded-2xl golden-border golden-glow bg-ancient-deep-purple">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-bold text-ancient-gold">选择标签</h2>
          <button
            @click="closeTagSelector"
            class="text-2xl text-ancient-cream/60 hover:text-ancient-cream"
          >
            ✕
          </button>
        </div>

        <div class="mb-6 p-4 rounded-lg bg-ancient-purple/30">
          <p class="text-sm text-ancient-cream/60 mb-2">已选标签：</p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tagId in selectedTags"
              :key="tagId"
              class="px-3 py-1 text-sm rounded-full flex items-center gap-1"
              :style="{ backgroundColor: getTagStyle(tagId).bg, color: getTagStyle(tagId).color }"
            >
              {{ getTagIcon(tagId) }} {{ getTagName(tagId) }}
              <button
                @click="toggleDreamTag(tagId)"
                class="ml-1 hover:opacity-70"
              >
                ×
              </button>
            </span>
            <span v-if="selectedTags.length === 0" class="text-ancient-cream/40 text-sm">未选择</span>
          </div>
        </div>

        <div class="mb-6">
          <p class="text-sm text-ancient-cream/70 mb-3">点击标签添加/移除：</p>
          <div class="space-y-4">
            <div v-for="(tags, category) in tagCategories" :key="category">
              <p class="text-xs text-ancient-gold/60 mb-2">{{ category }}</p>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="tag in tags"
                  :key="tag.id"
                  @click="toggleDreamTag(tag.id)"
                  class="px-3 py-1.5 text-sm rounded-full transition-all flex items-center gap-1"
                  :class="selectedTags.includes(tag.id) ? 'ring-2 ring-ancient-gold' : ''"
                  :style="{
                    backgroundColor: selectedTags.includes(tag.id) ? tag.color + '40' : 'rgba(255,255,255,0.1)',
                    borderColor: tag.color,
                    borderWidth: '1px',
                    color: selectedTags.includes(tag.id) ? tag.color : 'rgba(245,230,211,0.8)'
                  }"
                >
                  {{ tag.icon }} {{ tag.name }}
                  <span v-if="tag.isCustom" class="text-xs opacity-50">×</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="mb-6 p-4 rounded-lg bg-ancient-purple/20 border border-ancient-gold/10">
          <p class="text-sm text-ancient-cream/70 mb-3">新建自定义标签：</p>
          <div class="flex gap-2 mb-3">
            <input
              v-model="newTagName"
              type="text"
              placeholder="标签名称"
              class="flex-1 px-3 py-2 rounded-lg bg-ancient-purple/50 text-ancient-cream border border-ancient-gold/20 focus:border-ancient-gold/50 outline-none"
            />
            <button
              @click="saveTag"
              :disabled="!newTagName.trim()"
              class="px-4 py-2 rounded-lg bg-ancient-gold/20 text-ancient-gold hover:bg-ancient-gold/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              添加
            </button>
          </div>
          <div class="flex gap-3 items-center">
            <div class="flex gap-1">
              <button
                v-for="icon in tagIconOptions"
                :key="icon"
                @click="newTagIcon = icon"
                class="w-8 h-8 rounded text-lg flex items-center justify-center transition-all"
                :class="newTagIcon === icon ? 'bg-ancient-gold/30 ring-1 ring-ancient-gold' : 'hover:bg-white/10'"
              >
                {{ icon }}
              </button>
            </div>
            <div class="flex gap-1">
              <button
                v-for="color in tagColorOptions"
                :key="color"
                @click="newTagColor = color"
                class="w-6 h-6 rounded-full transition-all"
                :class="newTagColor === color ? 'ring-2 ring-white ring-offset-1 ring-offset-ancient-deep-purple' : 'hover:scale-110'"
                :style="{ backgroundColor: color }"
              />
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-3">
          <button
            @click="closeTagSelector"
            class="px-4 py-2 text-ancient-cream/60 hover:text-ancient-cream"
          >
            取消
          </button>
          <button
            @click="saveDreamTags"
            class="px-6 py-2 bg-ancient-gold text-ancient-black rounded-lg hover:bg-ancient-dark-gold font-bold"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { presetDreamTags, initCustomTags, getAllTags, searchTags, getTagColor, addCustomTag, deleteCustomTag } from '../utils/dreamTags'
import { formatDate, getModeLabel, getModeClass } from '../utils/format'
import DreamStats from './DreamStats.vue'

const store = useAppStore()

const currentYear = ref(new Date().getFullYear())
const currentMonth = ref(new Date().getMonth())
const selectedDate = ref('')
const selectedDayDreams = ref([])
const detailItem = ref(null)
const activeTab = ref('calendar')

// 使用 computed 实时同步 store.history，避免保存后日记不刷新
const allDreams = computed(() => store.history || [])

	// 标签相关
	const allAvailableTags = ref(presetDreamTags)

const filteredTags = computed(() => {
  const search = tagSearchInput.value.trim().toLowerCase()
  if (!search) return allAvailableTags.value.slice(0, 20)
  return allAvailableTags.value.filter(tag =>
    tag.name.toLowerCase().includes(search) || tag.category?.toLowerCase().includes(search)
  )
})
	const selectedTags = ref([])
	const showTagSelector = ref(false)
	const currentTagDreamId = ref(null)
	
	// 标签筛选
	const tagFilterMode = ref('any')
	const activeTagFilters = ref([])
const tagSearchInput = ref('')

onMounted(async () => {
  await store.loadSettings()
  await initCustomTags()
  allAvailableTags.value = getAllTags()
})

// 生成日历数据
const calendarDays = computed(() => {
  const days = []
  const firstDay = new Date(currentYear.value, currentMonth.value, 1)
  const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0)
  const startPadding = firstDay.getDay()

  // 填充空白
  for (let i = 0; i < startPadding; i++) {
    days.push(null)
  }

  // 填充日期
  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push(new Date(currentYear.value, currentMonth.value, d))
  }

  return days
})

function prevMonth() {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
  selectedDate.value = ''
  selectedDayDreams.value = []
}

function nextMonth() {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
  selectedDate.value = ''
  selectedDayDreams.value = []
}

function isToday(date) {
  const today = new Date()
  return date.getDate() === today.getDate() &&
         date.getMonth() === today.getMonth() &&
         date.getFullYear() === today.getFullYear()
}

function getDayClass(day) {
  if (!day) return ''
  const hasDreams = getDreamsForDay(day).length > 0
  const isSelected = selectedDate.value && isSameDay(day, new Date(selectedDate.value))
  const isTodayClass = isToday(day)

  let classes = 'border border-transparent'
  if (isSelected) {
    classes += ' border-ancient-gold bg-ancient-gold/20'
  } else if (hasDreams) {
    classes += ' bg-ancient-gold/10 border-ancient-gold/30'
  } else if (isTodayClass) {
    classes += ' bg-ancient-purple/50'
  }
  return classes
}

function isSameDay(d1, d2) {
  // 统一使用本地日期比较，避免时区问题
  const date1 = new Date(d1)
  const date2 = new Date(d2)
  return date1.getFullYear() === date2.getFullYear() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getDate() === date2.getDate()
}

function getDreamDate(dream) {
  // 优先使用用户指定的梦境日期，否则使用创建时间
  return dream.dreamDate || dream.createdAt
}

function getDreamsForDay(day) {
  return allDreams.value.filter(d => {
    const dreamDate = new Date(getDreamDate(d))
    return isSameDay(dreamDate, day)
  })
}

function selectDate(day) {
  // 使用本地日期格式化，避免 toISOString 转 UTC 导致时区偏移问题
  const year = day.getFullYear()
  const month = String(day.getMonth() + 1).padStart(2, '0')
  const date = String(day.getDate()).padStart(2, '0')
  selectedDate.value = `${year}-${month}-${date}`
  selectedDayDreams.value = getDreamsForDay(day)
}

function searchByDate() {
  if (selectedDate.value) {
    const date = new Date(selectedDate.value)
    currentYear.value = date.getFullYear()
    currentMonth.value = date.getMonth()
    selectedDayDreams.value = getDreamsForDay(date)
  }
}

function clearSearch() {
  selectedDate.value = ''
  selectedDayDreams.value = []
}

const formatSelectedDate = computed(() => {
  if (!selectedDate.value) return ''
  const date = new Date(selectedDate.value)
  return `${date.getMonth() + 1}月${date.getDate()}日的梦境`
})

function formatTime(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

async function deleteDream(id) {
  await store.deleteHistory(id)
  selectedDayDreams.value = selectedDayDreams.value.filter(d => d.id !== id)
}

function viewDetail(item) {
  detailItem.value = item
}

// 标签相关函数
function toggleTagFilter(tagId) {
  const index = activeTagFilters.value.indexOf(tagId)
  if (index > -1) {
    activeTagFilters.value.splice(index, 1)
  } else {
    activeTagFilters.value.push(tagId)
  }
}

function openTagSelector(dream) {
  currentTagDreamId.value = dream.id
  selectedTags.value = [...(dream.tags || [])]
  showTagSelector.value = true
}

function getTagStyle(tagId) {
  const tag = getAllTags().find(t => t.id === tagId)
  if (tag) {
    return {
      bg: tag.color + '30',
      color: tag.color
    }
  }
  return { bg: 'rgba(255,255,255,0.1)', color: 'rgba(245,230,211,0.7)' }
}

function getTagIcon(tagId) {
  const tag = getAllTags().find(t => t.id === tagId)
  return tag?.icon || '🏷️'
}

function getTagName(tagId) {
  const tag = getAllTags().find(t => t.id === tagId)
  return tag?.name || tagId
}

function toggleDreamTag(tagId) {
  const index = selectedTags.value.indexOf(tagId)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  } else {
    selectedTags.value.push(tagId)
  }
}

async function saveDreamTags() {
  const dreamId = currentTagDreamId.value
  const historyItem = store.history.find(d => d.id === dreamId)
  if (historyItem) {
    historyItem.tags = [...selectedTags.value]
    await store.saveSettings({ history: store.history })
  }
  showTagSelector.value = false
  selectedTags.value = []
  currentTagDreamId.value = null
}

async function deleteTag(tagId) {
  await deleteCustomTag(tagId)
  allAvailableTags.value = getAllTags()
  selectedTags.value = selectedTags.value.filter(id => id !== tagId)
}

const newTagName = ref('')
const newTagColor = ref('#6b7280')
const newTagIcon = ref('🏷️')

const tagColorOptions = [
  '#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'
]
const tagIconOptions = ['🏷️', '⭐', '🌙', '💫', '🔮', '🧠', '🌊', '🔥', '🌸', '⚡', '🦋', '🌈']

async function saveTag() {
  if (!newTagName.value.trim()) return
  const tag = {
    name: newTagName.value.trim(),
    icon: newTagIcon.value,
    color: newTagColor.value,
    category: '自定义'
  }
  await addCustomTag(tag)
  allAvailableTags.value = getAllTags()
  newTagName.value = ''
  newTagIcon.value = '🏷️'
  newTagColor.value = '#6b7280'
}

function closeTagSelector() {
  showTagSelector.value = false
  selectedTags.value = []
  currentTagDreamId.value = null
}

const tagCategories = computed(() => {
  const cats = {}
  getAllTags().forEach(tag => {
    const cat = tag.category || '其他'
    if (!cats[cat]) cats[cat] = []
    cats[cat].push(tag)
  })
  return cats
})
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.calendar-cell:hover {
  background: rgba(212, 175, 55, 0.1);
}
</style>

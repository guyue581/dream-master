<template>
  <div class="interpret-page">
    <!-- 页面头部 -->
    <header class="page-header">
      <h1 class="page-title">梦境解读</h1>
      <div class="mode-tabs">
        <button
          v-for="mode in modes"
          :key="mode.value"
          @click="switchMode(mode.value)"
          class="mode-tab"
          :class="{ active: currentMode === mode.value }"
        >
          <span class="tab-icon">{{ mode.icon }}</span>
          <span class="tab-label">{{ mode.label }}</span>
        </button>
      </div>
    </header>

    <div class="workspace">
      <!-- 左侧输入区 -->
      <div class="input-panel">
        <div class="panel-header">
          <span class="panel-icon">📝</span>
          <span class="panel-title">描述梦境</span>
          <span v-if="isLongDream" class="badge">智能分段</span>
        </div>

        <!-- 快捷标签 -->
        <div class="quick-tags">
          <button
            v-for="tag in quickTags.slice(0, 10)"
            :key="tag.label"
            @click="addTag(tag.label)"
            class="tag-btn"
          >
            {{ tag.icon }} {{ tag.label }}
          </button>
        </div>

        <!-- 输入框 -->
        <textarea
          v-model="dreamInput"
          @input="handleInput"
          placeholder="请详细描述你的梦境..."
          class="dream-input"
        ></textarea>

        <div class="input-meta">
          <span class="char-count" :class="{ highlight: isLongDream }">
            {{ charCount }} 字
          </span>
          <div class="input-actions">
            <button @click="toggleVoiceInput" class="action-btn" :class="{ active: isListening }">
              {{ isListening ? '🔴 停止' : '🎤 语音' }}
            </button>
            <button @click="clearInput" class="action-btn">清空</button>
          </div>
        </div>

        <!-- 关键词 -->
        <div v-if="extractedKeywords.length > 0" class="keywords">
          <span v-for="kw in extractedKeywords" :key="kw" class="keyword-tag">{{ kw }}</span>
        </div>

        <!-- 情绪选择 -->
        <div class="emotion-section">
          <div class="section-label">梦境情绪</div>
          <div class="emotion-list">
            <button
              v-for="emotion in emotions"
              :key="emotion.value"
              @click="selectedEmotion = emotion.value"
              class="emotion-btn"
              :class="{ active: selectedEmotion === emotion.value }"
            >
              {{ emotion.icon }} {{ emotion.label }}
            </button>
          </div>
        </div>

        <!-- 提交按钮 -->
        <button
          @click="startInterpretation"
          :disabled="!dreamInput.trim() || isLoading"
          class="submit-btn"
        >
          <span v-if="isLoading">
            <span v-if="isLongDream">解读中 {{ currentSegment }}/{{ totalSegments }}</span>
            <span v-else>解读中...</span>
          </span>
          <span v-else>开始解读 →</span>
        </button>
      </div>

      <!-- 右侧结果区 -->
      <div class="result-panel">
        <div v-if="!interpretation && !isLoading" class="result-placeholder">
          <div class="placeholder-icon">🔮</div>
          <p>输入梦境描述，点击开始解读</p>
        </div>

        <div v-else-if="isLoading && !interpretation" class="result-loading">
          <div class="loading-spinner"></div>
          <p>正在解读您的梦境...</p>
        </div>

        <div v-else class="result-content">
          <!-- 分段解读 -->
          <div v-if="isLongDream && segmentInterpretations.length > 0" class="segments">
            <div
              v-for="(seg, index) in segmentInterpretations"
              :key="index"
              class="segment-item"
            >
              <div class="segment-header">段落 {{ index + 1 }}</div>
              <div class="segment-body">{{ seg }}</div>
            </div>
          </div>

          <!-- 荣格原型 - 仅在荣格模式下显示 -->
          <div v-if="currentMode === 'jungian' && detectedArchetypes.length > 0" class="archetypes">
            <div class="section-label">🏛️ 荣格原型</div>
            <div class="archetype-list">
              <div
                v-for="a in detectedArchetypes.slice(0, 3)"
                :key="a.key"
                class="archetype-item"
              >
                <span class="archetype-icon">{{ a.icon }}</span>
                <div class="archetype-info">
                  <div class="archetype-name">{{ a.name }}</div>
                  <div class="archetype-match">{{ (a.confidence * 100).toFixed(0) }}%</div>
                </div>
              </div>
            </div>
            <div v-if="archetypeAnalysis" class="archetype-analysis">{{ archetypeAnalysis }}</div>
          </div>

          <!-- 主解读内容 -->
          <div class="interpretation-text">{{ interpretation }}</div>

          <!-- 操作栏 -->
          <div class="result-actions">
            <button @click="showImageGenerator = true" class="result-btn">
              🎨 生成配图
            </button>
            <button @click="showSaveDialog = true" class="result-btn primary">
              💾 保存到日记
            </button>
          </div>

          <!-- AI 聊天区域 -->
          <div class="chat-section">
            <div class="chat-header">💬 梦境对话</div>
            <div class="chat-messages">
              <div v-for="(msg, index) in chatMessages" :key="index" class="chat-message" :class="msg.role">
                <div class="chat-role">{{ msg.role === 'user' ? '你' : 'AI' }}</div>
                <div class="chat-content">{{ msg.content }}</div>
              </div>
            </div>
            <div class="chat-input-area">
              <input
                v-model="chatInput"
                @keyup.enter="sendChatMessage"
                placeholder="和AI聊聊你的梦境..."
                class="chat-input"
              />
              <button @click="sendChatMessage" :disabled="!chatInput.trim() || isLoading" class="chat-send-btn">
                发送
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 错误提示 -->
    <div v-if="errorMessage" class="error-toast">
      {{ errorMessage }}
    </div>

    <!-- 保存确认弹窗 -->
    <div v-if="showSaveDialog" class="modal-overlay" @click.self="showSaveDialog = false">
      <div class="modal">
        <h3 class="modal-title">💾 保存到日记</h3>
        <div style="margin-bottom: 20px;">
          <p style="color: rgba(255,255,255,0.6); font-size: 14px; margin-bottom: 12px;">选择梦境发生日期（默认为今天）：</p>
          <input
            type="date"
            v-model="saveDate"
            class="input-ancient px-4 py-2 rounded-lg w-full"
            style="background: rgba(26,15,46,0.8); border: 1px solid rgba(212,175,55,0.3); color: #f5e6d3;"
          />
        </div>
        <div class="modal-actions">
          <button @click="showSaveDialog = false" class="modal-btn">取消</button>
          <button @click="saveToHistory" class="modal-btn primary">保存</button>
        </div>
      </div>
    </div>

    <!-- 图片生成弹窗 -->
    <div v-if="showImageGenerator" class="modal-overlay" @click.self="showImageGenerator = false">
      <div class="modal">
        <h3 class="modal-title">🎨 生成梦境配图</h3>
        <textarea v-model="imagePrompt" placeholder="描述画面..." class="modal-input"></textarea>
        <div class="modal-actions">
          <button @click="showImageGenerator = false" class="modal-btn">取消</button>
          <button @click="generateImage" :disabled="!imagePrompt.trim() || isGeneratingImage" class="modal-btn primary">
            {{ isGeneratingImage ? '生成中...' : '生成' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../stores/app'
import { interpretDream, extractKeywordTags } from '../utils/api'
import { quickTags } from '../data/dreams'
import { detectArchetypes, generateArchetypeAnalysis } from '../utils/archetypes'

const route = useRoute()
const store = useAppStore()

const modes = [
  { value: 'freudian', label: '弗洛伊德', icon: '🧠' },
  { value: 'jungian', label: '荣格', icon: '🏛️' },
  { value: 'mystical', label: '玄学', icon: '🔮' }
]

const emotions = [
  { value: 'happy', label: '开心', icon: '😊' },
  { value: 'peaceful', label: '平静', icon: '😌' },
  { value: 'anxious', label: '焦虑', icon: '😰' },
  { value: 'fearful', label: '恐惧', icon: '😨' },
  { value: 'sad', label: '悲伤', icon: '😢' },
  { value: 'angry', label: '愤怒', icon: '😠' },
  { value: 'confused', label: '困惑', icon: '😕' },
  { value: 'excited', label: '兴奋', icon: '🤩' },
  { value: 'unknown', label: '无法描述', icon: '🌫️' },
  { value: 'forgotten', label: '忘记了', icon: '❓' }
]

const currentMode = ref('freudian')
const dreamInput = ref('')
const selectedEmotion = ref('')
const extractedKeywords = ref([])
const interpretation = ref('')
const segmentInterpretations = ref([])
const isLoading = ref(false)
const errorMessage = ref('')
const followUpQuestion = ref('')
const showImageGenerator = ref(false)
const imagePrompt = ref('')
const isGeneratingImage = ref(false)
const currentSegment = ref(0)
const totalSegments = ref(0)
const dreamSegments = ref([])
const detectedArchetypes = ref([])
const archetypeAnalysis = ref('')
const voiceStartText = ref('')
const chatMessages = ref([])
const chatInput = ref('')
const showSaveDialog = ref(false)
const saveDate = ref('')

const charCount = computed(() => dreamInput.value.trim().length)
const isLongDream = computed(() => charCount.value > 500)

function smartSegment(text) {
  if (!text || typeof text !== 'string') return [text || '']
  const segments = []
  const paragraphs = text.split(/\n+/)
  if (paragraphs.length > 1) {
    paragraphs.forEach(p => { if (p.trim().length > 50) segments.push(p.trim()) })
  }
  if (segments.length === 0 || segments.join('').length > 1500) {
    segments.length = 0
    const sentences = text.split(/[。！？.!?]+/).filter(s => s.trim().length > 10)
    let segBuffer = ''
    sentences.forEach(sentence => {
      if ((segBuffer + sentence).length > 400) {
        if (segBuffer) segments.push(segBuffer)
        segBuffer = sentence
      } else {
        segBuffer += (segBuffer ? '。' : '') + sentence
      }
    })
    if (segBuffer) segments.push(segBuffer)
  }
  if (segments.length === 1 && segments[0].length > 500) {
    const mid = Math.floor(segments[0].length / 2)
    const halfPoint = segments[0].slice(0, mid).lastIndexOf('，')
    const splitPoint = halfPoint > 0 ? halfPoint : mid
    segments.splice(0, 1, segments[0].slice(0, splitPoint), segments[0].slice(splitPoint))
  }
  return segments.slice(0, 5)
}

onMounted(() => {
  if (route.query.mode && modes.some(m => m.value === route.query.mode)) {
    currentMode.value = route.query.mode
  }
  if (route.query.quick === 'true') {
    setTimeout(() => { const t = document.querySelector('.dream-input'); if (t) t.focus() }, 100)
  }
})

function addTag(label) {
  dreamInput.value = dreamInput.value ? dreamInput.value + '、' + label : '梦见' + label
  handleInput()
}

function handleInput() {
  if (dreamInput.value.trim()) {
    extractedKeywords.value = extractKeywordTags(dreamInput.value)
    dreamSegments.value = isLongDream.value ? smartSegment(dreamInput.value) : []
  } else {
    extractedKeywords.value = []
    dreamSegments.value = []
  }
}

function switchMode(mode) {
  currentMode.value = mode
  // 切换模式时保留输入内容，只清空解析结果
  interpretation.value = ''
  segmentInterpretations.value = []
  detectedArchetypes.value = []
  archetypeAnalysis.value = []
  chatMessages.value = []
  errorMessage.value = ''
}

function clearInput() {
  dreamInput.value = ''
  extractedKeywords.value = []
  interpretation.value = ''
  segmentInterpretations.value = []
  dreamSegments.value = []
  errorMessage.value = ''
  detectedArchetypes.value = []
  archetypeAnalysis.value = ''
  chatMessages.value = []
}

const isListening = ref(false)
const speechRecognition = ref(null)

function initSpeechRecognition() {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) return false
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
  speechRecognition.value = new SpeechRecognition()
  speechRecognition.value.continuous = true
  speechRecognition.value.interimResults = true
  speechRecognition.value.lang = 'zh-CN'
  speechRecognition.value.onresult = (event) => {
    let transcript = ''
    for (let i = 0; i < event.results.length; i++) {
      if (event.results[i] && event.results[i][0]) transcript += event.results[i][0].transcript
    }
    dreamInput.value = voiceStartText.value ? voiceStartText.value + transcript : transcript
    handleInput()
  }
  speechRecognition.value.onerror = () => { isListening.value = false }
  speechRecognition.value.onend = () => { isListening.value = false }
  return true
}

function toggleVoiceInput() {
  if (isListening.value) {
    if (speechRecognition.value) speechRecognition.value.stop()
    isListening.value = false
  } else {
    if (!speechRecognition.value) { if (!initSpeechRecognition()) { alert('浏览器不支持语音识别'); return } }
    try {
      voiceStartText.value = dreamInput.value
      speechRecognition.value.start()
      isListening.value = true
    } catch (e) { console.error(e); isListening.value = false }
  }
}

async function startInterpretation() {
  if (!dreamInput.value.trim()) return
  isLoading.value = true
  errorMessage.value = ''
  interpretation.value = ''
  segmentInterpretations.value = []
  try {
    if (isLongDream.value) {
      const segments = smartSegment(dreamInput.value)
      totalSegments.value = segments.length
      let combined = ''
      for (let i = 0; i < segments.length; i++) {
        currentSegment.value = i + 1
        const res = await interpretDream(segments[i], currentMode.value, store.settings.apiSettings, null, i + 1, segments.length, false, selectedEmotion.value)
        segmentInterpretations.value.push(res)
        combined += `\n===== 段落 ${i + 1}/${segments.length} =====\n\n${res}\n\n`
      }
      const summary = await interpretDream(dreamInput.value, currentMode.value, store.settings.apiSettings, null, 0, 0, true, selectedEmotion.value)
      interpretation.value = combined + `\n===== 综合解读 =====\n\n${summary}`
      detectedArchetypes.value = detectArchetypes(dreamInput.value)
      archetypeAnalysis.value = generateArchetypeAnalysis(dreamInput.value, detectedArchetypes.value)
    } else {
      interpretation.value = await interpretDream(dreamInput.value, currentMode.value, store.settings.apiSettings, null, 0, 0, false, selectedEmotion.value)
      detectedArchetypes.value = detectArchetypes(dreamInput.value)
      archetypeAnalysis.value = generateArchetypeAnalysis(dreamInput.value, detectedArchetypes.value)
    }
  } catch (error) {
    errorMessage.value = error.message || '解读失败，请稍后重试'
  } finally {
    isLoading.value = false
    currentSegment.value = 0
    totalSegments.value = 0
  }
}

async function sendChatMessage() {
  if (!chatInput.value.trim() || isLoading.value) return
  const userMsg = chatInput.value.trim()
  chatMessages.value.push({ role: 'user', content: userMsg })
  chatInput.value = ''
  isLoading.value = true
  errorMessage.value = ''
  try {
    const answer = await interpretDream(dreamInput.value, currentMode.value, store.settings.apiSettings, userMsg)
    chatMessages.value.push({ role: 'assistant', content: answer })
  } catch (error) {
    errorMessage.value = error.message || '对话失败'
    chatMessages.value.push({ role: 'assistant', content: '抱歉，对话出现了问题：' + error.message })
  } finally { isLoading.value = false }
}

async function submitFollowUp() {
  if (!followUpQuestion.value.trim() || isLoading.value) return
  isLoading.value = true
  errorMessage.value = ''
  try {
    const answer = await interpretDream(dreamInput.value, currentMode.value, store.settings.apiSettings, followUpQuestion.value)
    interpretation.value += '\n\n---\n\n追问：' + followUpQuestion.value + '\n\n' + answer
    followUpQuestion.value = ''
  } catch (error) {
    errorMessage.value = error.message || '追问失败'
  } finally { isLoading.value = false }
}

async function saveToHistory() {
  try {
    // 使用用户选择的日期，若未选择则使用当前时间
    const dreamDate = saveDate.value ? new Date(saveDate.value + 'T12:00:00') : new Date()
    await store.addHistory({
      dream: dreamInput.value,
      mode: currentMode.value,
      interpretation: interpretation.value,
      keywords: extractedKeywords.value,
      emotion: selectedEmotion.value,
      archetypes: detectedArchetypes.value.map(a => ({ key: a.key, name: a.name, icon: a.icon, confidence: a.confidence })),
      archetypeAnalysis: archetypeAnalysis.value,
      dreamDate: dreamDate.toISOString()
    })
    showSaveDialog.value = false
    saveDate.value = ''
    alert('已保存到日记')
  } catch (e) {
    console.error('保存失败:', e)
    alert('保存失败: ' + e.message)
  }
}

function generateImage() {
  if (!imagePrompt.value.trim()) return
  const apiSettings = store.settings.apiSettings
  const hasAuth = apiSettings?.apiKey || (apiSettings?.accessKeyId && apiSettings?.secretAccessKey)
  if (!hasAuth) { alert('请配置API Key 或 AK/SK'); return }
  let model = apiSettings.provider === 'deepseek' ? 'deepseek-v4-flash' : (apiSettings.model || 'deepseek-v4-flash')
  if (apiSettings.provider === 'doubao' && apiSettings.endpointId) {
    model = apiSettings.endpointId
  } else if (apiSettings.customModel) {
    model = apiSettings.customModel
  }
  isGeneratingImage.value = true
  store.callApi({
    provider: apiSettings.provider, baseUrl: apiSettings.baseUrl,
    apiKey: apiSettings.apiKey, model,
    messages: [
      { role: 'system', content: 'You are an AI that describes dream scenes as image prompts. Output only the English description (within 100 characters).' },
      { role: 'user', content: `Describe this dream scene as an image prompt: ${imagePrompt.value || dreamInput.value}` }
    ], temperature: 0.9, maxTokens: 200,
    accessKeyId: apiSettings.accessKeyId,
    secretAccessKey: apiSettings.secretAccessKey,
    endpointId: apiSettings.endpointId
  }).then(prompt => {
    const text = typeof prompt === 'string' ? prompt.trim() : String(prompt).trim()
    if (!text) { alert('生成提示词为空'); return }
    window.open(`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(text)}&image_size=landscape_16_9`, '_blank')
    showImageGenerator.value = false
  }).catch(err => { alert('生成失败: ' + err.message) }).finally(() => { isGeneratingImage.value = false })
}
</script>

<style scoped>
.interpret-page {
  padding: 40px;
  max-width: 1400px;
  margin: 0 auto;
  color: rgba(255, 255, 255, 0.9);
}

/* 页面头部 */
.page-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: 28px;
  font-weight: 600;
  color: #e8d5a3;
  letter-spacing: 4px;
  margin-bottom: 20px;
}

.mode-tabs {
  display: flex;
  gap: 8px;
}

.mode-tab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mode-tab:hover {
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.8);
}

.mode-tab.active {
  background: rgba(232, 213, 163, 0.12);
  border-color: rgba(232, 213, 163, 0.25);
  color: #e8d5a3;
}

/* 工作区 */
.workspace {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

/* 面板 */
.input-panel, .result-panel {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 28px;
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.panel-icon {
  font-size: 20px;
}

.panel-title {
  font-size: 16px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.8);
}

.badge {
  margin-left: auto;
  padding: 4px 10px;
  background: rgba(232, 213, 163, 0.1);
  border-radius: 100px;
  font-size: 11px;
  color: rgba(232, 213, 163, 0.7);
}

/* 快捷标签 */
.quick-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
}

.tag-btn {
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 100px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  transition: all 0.2s ease;
}

.tag-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(232, 213, 163, 0.3);
  color: rgba(255, 255, 255, 0.8);
}

/* 输入框 */
.dream-input {
  width: 100%;
  height: 200px;
  padding: 16px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 15px;
  line-height: 1.7;
  resize: none;
  transition: border-color 0.2s ease;
}

.dream-input:focus {
  outline: none;
  border-color: rgba(232, 213, 163, 0.3);
}

.dream-input::placeholder {
  color: rgba(255, 255, 255, 0.25);
}

/* 输入元信息 */
.input-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  margin-bottom: 16px;
}

.char-count {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.35);
}

.char-count.highlight {
  color: #e8d5a3;
}

.input-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
}

.action-btn.active {
  background: rgba(239, 68, 68, 0.15);
  border-color: rgba(239, 68, 68, 0.3);
  color: #ef4444;
}

/* 关键词 */
.keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 20px;
}

.keyword-tag {
  padding: 4px 10px;
  background: rgba(232, 213, 163, 0.1);
  border-radius: 100px;
  font-size: 12px;
  color: rgba(232, 213, 163, 0.8);
}

/* 情绪 */
.emotion-section {
  margin-bottom: 20px;
}

.section-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
  margin-bottom: 10px;
  letter-spacing: 1px;
}

.emotion-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.emotion-btn {
  padding: 8px 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.2s ease;
}

.emotion-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.8);
}

.emotion-btn.active {
  background: rgba(232, 213, 163, 0.12);
  border-color: rgba(232, 213, 163, 0.25);
  color: #e8d5a3;
}

/* 提交按钮 */
.submit-btn {
  width: 100%;
  padding: 14px;
  background: rgba(232, 213, 163, 0.12);
  border: 1px solid rgba(232, 213, 163, 0.25);
  border-radius: 12px;
  color: #e8d5a3;
  font-size: 15px;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.submit-btn:hover:not(:disabled) {
  background: rgba(232, 213, 163, 0.2);
  transform: translateY(-1px);
}

.submit-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* 结果面板 */
.result-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 400px;
  color: rgba(255, 255, 255, 0.25);
}

.placeholder-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.result-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 400px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 2px solid rgba(232, 213, 163, 0.2);
  border-top-color: #e8d5a3;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 结果内容 */
.result-content {
  animation: fadeIn 0.4s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.segments {
  margin-bottom: 24px;
}

.segment-item {
  padding: 16px;
  background: rgba(0, 0, 0, 0.15);
  border-left: 3px solid rgba(232, 213, 163, 0.3);
  border-radius: 0 10px 10px 0;
  margin-bottom: 12px;
}

.segment-header {
  font-size: 12px;
  color: rgba(232, 213, 163, 0.6);
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.segment-body {
  font-size: 14px;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.75);
}

/* 荣格原型 */
.archetypes {
  padding: 20px;
  background: rgba(147, 112, 219, 0.08);
  border: 1px solid rgba(147, 112, 219, 0.15);
  border-radius: 12px;
  margin-bottom: 24px;
}

.archetype-list {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.archetype-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: rgba(147, 112, 219, 0.1);
  border-radius: 10px;
}

.archetype-icon {
  font-size: 20px;
}

.archetype-name {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
}

.archetype-match {
  font-size: 11px;
  color: rgba(232, 213, 163, 0.7);
}

.archetype-analysis {
  font-size: 13px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.6);
}

/* 解读文本 */
.interpretation-text {
  font-size: 15px;
  line-height: 1.9;
  color: rgba(255, 255, 255, 0.8);
  white-space: pre-wrap;
  margin-bottom: 24px;
}

/* 结果操作 */
.result-actions {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.result-btn {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: all 0.2s ease;
}

.result-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.9);
}

.result-btn.primary {
  background: rgba(232, 213, 163, 0.12);
  border-color: rgba(232, 213, 163, 0.25);
  color: #e8d5a3;
}

.result-btn.primary:hover {
  background: rgba(232, 213, 163, 0.2);
}

/* AI 聊天区域 */
.chat-section {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.chat-header {
  font-size: 14px;
  font-weight: 500;
  color: #e8d5a3;
  margin-bottom: 12px;
}

.chat-messages {
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 12px;
  padding-right: 4px;
}

.chat-messages::-webkit-scrollbar {
  width: 4px;
}

.chat-messages::-webkit-scrollbar-thumb {
  background: rgba(232, 213, 163, 0.2);
  border-radius: 2px;
}

.chat-message {
  margin-bottom: 12px;
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.6;
}

.chat-message.user {
  background: rgba(232, 213, 163, 0.08);
  border: 1px solid rgba(232, 213, 163, 0.15);
  margin-left: 20px;
}

.chat-message.assistant {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  margin-right: 20px;
}

.chat-role {
  font-size: 12px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.4);
  margin-bottom: 4px;
}

.chat-content {
  color: rgba(255, 255, 255, 0.8);
  white-space: pre-wrap;
}

.chat-input-area {
  display: flex;
  gap: 10px;
}

.chat-input {
  flex: 1;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
}

.chat-input:focus {
  outline: none;
  border-color: rgba(232, 213, 163, 0.3);
}

.chat-input::placeholder {
  color: rgba(255, 255, 255, 0.25);
}

.chat-send-btn {
  padding: 12px 24px;
  background: rgba(232, 213, 163, 0.1);
  border: 1px solid rgba(232, 213, 163, 0.2);
  border-radius: 10px;
  color: #e8d5a3;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.chat-send-btn:hover:not(:disabled) {
  background: rgba(232, 213, 163, 0.18);
}

.chat-send-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* 错误提示 */
.error-toast {
  position: fixed;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  padding: 14px 28px;
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 12px;
  color: #fca5a5;
  font-size: 14px;
  z-index: 200;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateX(-50%) translateY(20px); }
  to { opacity: 1; transform: translateX(-50%) translateY(0); }
}

/* 弹窗 */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 300;
}

.modal {
  width: 100%;
  max-width: 480px;
  margin: 20px;
  padding: 32px;
  background: #14122a;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #e8d5a3;
  margin-bottom: 20px;
}

.modal-input {
  width: 100%;
  height: 100px;
  padding: 14px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  resize: none;
  margin-bottom: 20px;
}

.modal-input:focus {
  outline: none;
  border-color: rgba(232, 213, 163, 0.3);
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.modal-btn {
  padding: 10px 24px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: all 0.2s ease;
}

.modal-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.9);
}

.modal-btn.primary {
  background: rgba(232, 213, 163, 0.12);
  border-color: rgba(232, 213, 163, 0.25);
  color: #e8d5a3;
}

.modal-btn.primary:hover {
  background: rgba(232, 213, 163, 0.2);
}

/* 响应式 */
@media (max-width: 1000px) {
  .workspace {
    grid-template-columns: 1fr;
  }
  .interpret-page {
    padding: 24px;
  }
}
</style>

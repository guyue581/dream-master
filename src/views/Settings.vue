<template>
  <div class="settings-page">
    <div class="settings-scroll">
      <div class="page-header">
        <h1 class="page-title">⚙️ 设置</h1>
        <p class="page-subtitle">配置你的解梦助手</p>
      </div>

      <!-- API设置 -->
      <div class="settings-card">
        <h2 class="card-title">🔑 AI API 配置</h2>

        <!-- 提供商选择 -->
        <div class="form-group">
          <label class="form-label">API 提供商</label>
          <div class="provider-grid">
            <button
              v-for="provider in providers"
              :key="provider.value"
              @click="selectProvider(provider.value)"
              class="provider-btn"
              :class="{ active: apiSettings.provider === provider.value }"
            >
              <span class="provider-icon">{{ provider.icon }}</span>
              <span class="provider-name">{{ provider.label }}</span>
            </button>
          </div>
        </div>

        <!-- 模型选择（合并：可搜索下拉 + 支持自定义输入） -->
        <div class="form-group">
          <label class="form-label">模型</label>
          <div class="searchable-select" ref="selectRef">
            <div class="select-trigger" @click="toggleDropdown">
              <input
                v-model="searchText"
                type="text"
                class="select-search"
                :placeholder="selectedModelLabel || '搜索或输入模型名称...'"
                @focus="openDropdown"
                @input="onSearchInput"
                @keydown.enter="onSearchEnter"
              />
              <span class="select-arrow" :class="{ open: dropdownOpen }">▼</span>
            </div>
            <div v-if="dropdownOpen" class="select-dropdown">
              <div
                v-for="model in filteredModels"
                :key="model.value"
                class="select-option"
                :class="{ active: apiSettings.model === model.value }"
                @click="selectModel(model)"
              >
                <span class="option-name">{{ model.label }}</span>
                <span class="option-tag">{{ model.tag }}</span>
              </div>
              <div v-if="searchText && !filteredModels.some(m => m.value === searchText || m.label === searchText)" class="select-custom-option" @click="selectCustomFromSearch">
                <span class="option-name">使用自定义模型: "{{ searchText }}"</span>
                <span class="option-tag">自定义</span>
              </div>
              <div v-if="filteredModels.length === 0 && !searchText" class="select-empty">无匹配模型</div>
            </div>
          </div>
          <p v-if="currentModelHint" class="form-hint">{{ currentModelHint }}</p>
        </div>

        <!-- API Key -->
        <div class="form-group">
          <label class="form-label">API Key</label>
          <input
            v-model="apiSettings.apiKey"
            type="password"
            placeholder="请输入你的API Key"
            class="form-input"
          />
          <p v-if="apiSettings.provider === 'doubao'" class="form-hint">豆包可使用 API Key 或 AK/SK 签名认证，优先使用 AK/SK</p>
        </div>

        <!-- 豆包专属：AK/SK -->
        <template v-if="apiSettings.provider === 'doubao'">
          <div class="form-group">
            <label class="form-label">Access Key ID (AK)</label>
            <input
              v-model="apiSettings.accessKeyId"
              type="text"
              placeholder="火山引擎 Access Key ID"
              class="form-input"
            />
            <p class="form-hint">在火山引擎控制台 → 密钥管理中获取</p>
          </div>
          <div class="form-group">
            <label class="form-label">Secret Access Key (SK)</label>
            <input
              v-model="apiSettings.secretAccessKey"
              type="password"
              placeholder="火山引擎 Secret Access Key"
              class="form-input"
            />
          </div>
          <div class="form-group">
            <label class="form-label">接入点 ID (Endpoint ID)</label>
            <input
              v-model="apiSettings.endpointId"
              type="text"
              placeholder="在火山方舟控制台创建接入点后获取"
              class="form-input"
            />
            <p class="form-hint">豆包使用 Endpoint ID 调用模型，在火山方舟控制台 → 模型推理 → 创建接入点获取</p>
          </div>
        </template>

        <!-- Base URL -->
        <div class="form-group">
          <label class="form-label">API 地址</label>
          <input
            v-model="apiSettings.baseUrl"
            type="text"
            placeholder="API Base URL"
            class="form-input"
          />
        </div>

        <!-- 测试连接 -->
        <button
          @click="testConnection"
          :disabled="(!apiSettings.apiKey && !(apiSettings.accessKeyId && apiSettings.secretAccessKey)) || isTesting"
          class="test-btn"
        >
          {{ isTesting ? '测试中...' : '测试连接' }}
        </button>

        <div v-if="testResult" class="test-result" :class="testResult.success ? 'success' : 'error'">
          <div class="test-main">{{ testResult.message }}</div>
          <div v-if="testResult.details" class="test-details">
            <div v-for="(detail, i) in testResult.details" :key="i" class="test-detail-item">
              <span :class="detail.pass ? 'detail-pass' : 'detail-fail'">{{ detail.pass ? '✅' : '❌' }}</span>
              <span>{{ detail.name }}：{{ detail.info }}</span>
            </div>
          </div>
          <div v-if="testResult.suggestion" class="test-suggestion">💡 {{ testResult.suggestion }}</div>
        </div>

        <!-- 保存设置（紧跟测试连接） -->
        <div class="save-inline">
          <div class="save-mode-row">
            <label class="radio-label">
              <input type="radio" v-model="saveMode" value="permanent" class="radio-input" />
              <span>长期保存（加密存储）</span>
            </label>
            <label class="radio-label">
              <input type="radio" v-model="saveMode" value="temporary" class="radio-input" />
              <span>临时保存（关闭后清除）</span>
            </label>
          </div>
          <button @click="saveSettings" class="save-btn">
            {{ saveMode === 'temporary' ? '临时保存' : '保存设置' }}
          </button>
        </div>
      </div>

      <!-- 隐私PIN锁定 -->
      <div class="settings-card">
        <h2 class="card-title">🔐 隐私保护</h2>

        <label class="checkbox-label">
          <input type="checkbox" v-model="pinLockEnabled" class="checkbox-input" />
          <span>启用PIN码锁定</span>
        </label>
        <p class="form-hint">启用后，每次打开应用都需要输入PIN码解锁</p>

        <div v-if="pinLockEnabled" class="pin-section">
          <div class="form-group">
            <label class="form-label">设置PIN码</label>
            <input v-model="newPin" type="password" maxlength="4" placeholder="输入4位数字" class="form-input" />
          </div>
          <div class="form-group">
            <label class="form-label">确认PIN码</label>
            <input v-model="confirmPin" type="password" maxlength="4" placeholder="再次输入" class="form-input" />
          </div>
          <div v-if="pinError" class="pin-error">{{ pinError }}</div>
          <div v-if="pinSuccess" class="pin-success">{{ pinSuccess }}</div>
        </div>
      </div>

      <!-- 关于 -->
      <div class="settings-card">
        <h2 class="card-title">ℹ️ 关于</h2>
        <div class="about-info">
          <div class="about-row"><span>版本</span><span>1.2.0</span></div>
          <div class="about-row"><span>开发者</span><span>古月开发</span></div>
          <div class="about-row"><span>功能</span><span>古今解梦双轨解读</span></div>
          <div class="about-row"><span>分析模式</span><span>弗洛伊德 / 荣格 / 玄学</span></div>
        </div>
        <p class="about-slogan">解梦 · 探索潜意识的奥秘</p>
      </div>

      <!-- 底部留白 -->
      <div style="height: 40px;"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useAppStore } from '../stores/app'

const store = useAppStore()

const apiSettings = ref({
  provider: 'deepseek',
  apiKey: '',
  baseUrl: 'https://api.deepseek.com/v1',
  model: 'deepseek-v4-flash',
  endpointId: '',
  accessKeyId: '',
  secretAccessKey: ''
})
const isTesting = ref(false)
const testResult = ref(null)
const pinLockEnabled = ref(false)
const newPin = ref('')
const confirmPin = ref('')
const pinError = ref('')
const pinSuccess = ref('')
const saveMode = ref('permanent')

const searchText = ref('')
const dropdownOpen = ref(false)
const selectRef = ref(null)

const providers = [
  { value: 'deepseek', label: 'DeepSeek', icon: '🔮' },
  { value: 'qwen', label: '通义千问', icon: '🐉' },
  { value: 'silicon', label: '硅基流动', icon: '💧' },
  { value: 'doubao', label: '豆包', icon: '🌟' }
]

const modelOptions = {
  deepseek: [
    { value: 'deepseek-chat', label: 'deepseek-chat', tag: '通用对话', hint: 'DeepSeek 通用对话模型（兼容旧版，2026/07/24弃用）' },
    { value: 'deepseek-reasoner', label: 'deepseek-reasoner', tag: '深度推理', hint: 'DeepSeek 推理模型（兼容旧版，2026/07/24弃用）' },
    { value: 'deepseek-v4-flash', label: 'deepseek-v4-flash', tag: '通用对话', hint: 'DeepSeek V4 轻量版，速度快，推荐日常使用' },
    { value: 'deepseek-v4-pro', label: 'deepseek-v4-pro', tag: '通用对话', hint: 'DeepSeek V4 专业版，性能更强' }
  ],
  qwen: [
    { value: 'qwen-max', label: 'qwen-max', tag: '通用对话', hint: '通义千问 Max 旗舰版，最强能力' },
    { value: 'qwen-plus', label: 'qwen-plus', tag: '通用对话', hint: '通义千问 Plus 增强版，性价比高' },
    { value: 'qwen-turbo', label: 'qwen-turbo', tag: '通用对话', hint: '通义千问 Turbo 极速版，速度最快' },
    { value: 'qwen-flash', label: 'qwen-flash', tag: '通用对话', hint: '通义千问 Flash 轻量版，成本极低' }
  ],
  silicon: [
    { value: 'deepseek-ai/DeepSeek-V3', label: 'DeepSeek-V3', tag: '通用对话', hint: 'DeepSeek V3 满血版' },
    { value: 'deepseek-ai/DeepSeek-R1', label: 'DeepSeek-R1', tag: '深度推理', hint: 'DeepSeek R1 推理模型' },
    { value: 'Qwen/QwQ-32B', label: 'QwQ-32B', tag: '深度推理', hint: '通义千问 QwQ 32B 推理模型' }
  ],
  doubao: [
    { value: 'doubao-seed-1-6-251015', label: 'doubao-seed-1.6', tag: '通用对话', hint: '豆包 Seed 1.6 最新版，综合能力大幅提升' },
    { value: 'doubao-seed-1-6-flash', label: 'doubao-seed-1.6-flash', tag: '通用对话', hint: '豆包 Seed 1.6 Flash 极速版' },
    { value: 'doubao-pro-32k', label: 'doubao-pro-32k', tag: '通用对话', hint: '豆包 Pro 32K 上下文' },
    { value: 'doubao-lite-32k', label: 'doubao-lite-32k', tag: '通用对话', hint: '豆包 Lite 32K 轻量版' }
  ]
}

const baseUrls = {
  deepseek: 'https://api.deepseek.com/v1',
  qwen: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  silicon: 'https://api.siliconflow.cn/v1',
  doubao: 'https://ark.cn-beijing.volces.com/api/v3'
}

const currentModels = computed(() => modelOptions[apiSettings.value.provider] || [])

const filteredModels = computed(() => {
  const models = currentModels.value
  if (!searchText.value) return models
  const q = searchText.value.toLowerCase()
  return models.filter(m =>
    m.label.toLowerCase().includes(q) ||
    m.value.toLowerCase().includes(q) ||
    m.tag.toLowerCase().includes(q)
  )
})

const selectedModelLabel = computed(() => {
  const models = currentModels.value
  const found = models.find(m => m.value === apiSettings.value.model)
  return found ? `${found.label} — ${found.tag}` : apiSettings.value.model
})

const currentModelHint = computed(() => {
  const models = modelOptions[apiSettings.value.provider] || []
  const model = models.find(m => m.value === apiSettings.value.model)
  return model?.hint || ''
})

function toggleDropdown() {
  dropdownOpen.value = !dropdownOpen.value
}

function openDropdown() {
  dropdownOpen.value = true
}

function onSearchInput() {
  dropdownOpen.value = true
}

function onSearchEnter() {
  const text = searchText.value.trim()
  if (!text) return
  const matched = filteredModels.value.find(m => m.value === text || m.label === text)
  if (matched) {
    selectModel(matched)
  } else {
    apiSettings.value.model = text
    searchText.value = ''
    dropdownOpen.value = false
  }
}

function selectModel(model) {
  apiSettings.value.model = model.value
  searchText.value = ''
  dropdownOpen.value = false
}

function selectCustomFromSearch() {
  const text = searchText.value.trim()
  if (text) {
    apiSettings.value.model = text
    searchText.value = ''
    dropdownOpen.value = false
  }
}

function onClickOutside(e) {
  if (selectRef.value && !selectRef.value.contains(e.target)) {
    dropdownOpen.value = false
  }
}

onMounted(async () => {
  document.addEventListener('click', onClickOutside)

  await store.loadSettings()
  if (store.settings.apiSettings) {
    apiSettings.value = { ...apiSettings.value, ...store.settings.apiSettings }
    if (!apiSettings.value.model) {
      apiSettings.value.model = modelOptions[apiSettings.value.provider]?.[0]?.value || 'deepseek-v4-flash'
    }
  }
  if (store.settings.pinLockEnabled) pinLockEnabled.value = store.settings.pinLockEnabled

  const tempConfig = await window.electronAPI?.getTempConfig?.()
  if (tempConfig?.apiSettings) {
    apiSettings.value = { ...apiSettings.value, ...tempConfig.apiSettings }
    if (!apiSettings.value.model) {
      apiSettings.value.model = modelOptions[apiSettings.value.provider]?.[0]?.value || 'deepseek-v4-flash'
    }
    saveMode.value = 'temporary'
  }
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onClickOutside)
})

function selectProvider(provider) {
  apiSettings.value.provider = provider
  apiSettings.value.baseUrl = baseUrls[provider]
  const firstModel = modelOptions[provider]?.[0]?.value || ''
  apiSettings.value.model = firstModel
  searchText.value = ''
}

async function testConnection() {
  const hasAuth = apiSettings.value.apiKey || (apiSettings.value.accessKeyId && apiSettings.value.secretAccessKey)
  if (!hasAuth) return
  isTesting.value = true
  testResult.value = null

  const details = []

  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 8000)
    await fetch(apiSettings.value.baseUrl, { method: 'HEAD', signal: controller.signal, mode: 'no-cors' })
    clearTimeout(timeoutId)
    details.push({ name: '网络连通性', pass: true, info: 'API地址可达' })
  } catch (e) {
    details.push({ name: '网络连通性', pass: false, info: '无法连接API地址，请检查网络' })
  }

  try {
    let model = apiSettings.value.model
    if (apiSettings.value.provider === 'doubao' && apiSettings.value.endpointId) {
      model = apiSettings.value.endpointId
    }
    await store.callApi({
      provider: apiSettings.value.provider,
      baseUrl: apiSettings.value.baseUrl,
      apiKey: apiSettings.value.apiKey,
      model,
      messages: [{ role: 'user', content: '你好，请简单回复' }],
      temperature: 0.5,
      maxTokens: 100,
      accessKeyId: apiSettings.value.accessKeyId,
      secretAccessKey: apiSettings.value.secretAccessKey,
      endpointId: apiSettings.value.endpointId
    })
    details.push({ name: 'API Key 有效性', pass: true, info: '认证成功' })
    details.push({ name: '模型可用性', pass: true, info: `模型 ${model} 可正常调用` })
    testResult.value = { success: true, message: '✅ 连接测试全部通过！', details }
  } catch (error) {
    const errorMsg = error.message || '未知错误'
    const is401 = errorMsg.includes('401') || errorMsg.includes('无效') || errorMsg.includes('认证')
    const isModel = errorMsg.includes('模型') || errorMsg.includes('model')
    const isFormat = errorMsg.includes('格式异常') || errorMsg.includes('content')

    details.push({ name: 'API Key 有效性', pass: !is401, info: is401 ? 'API Key无效或已过期' : '认证通过' })
    details.push({ name: '模型可用性', pass: !isModel && !isFormat, info: isModel ? errorMsg : (isFormat ? '模型返回格式异常' : '模型可用') })

    let suggestion = ''
    if (is401) suggestion = '请检查API Key是否正确，是否已过期或被禁用'
    else if (errorMsg.includes('429') || errorMsg.includes('频繁')) suggestion = '请求过于频繁，请稍后再试'
    else if (errorMsg.includes('余额') || errorMsg.includes('insufficient')) suggestion = '账户余额不足，请充值后重试'
    else if (errorMsg.includes('网络') || errorMsg.includes('ECONNREFUSED')) suggestion = '网络连接失败，请检查网络设置或代理配置'
    else if (isFormat) suggestion = '模型返回了非标准格式的数据，请检查模型名称是否正确，或尝试其他模型'
    else suggestion = '请检查API地址、Key和模型名称是否正确'

    testResult.value = { success: false, message: `❌ 连接失败：${errorMsg}`, details, suggestion }
  } finally {
    isTesting.value = false
  }
}

async function saveSettings() {
  if (pinLockEnabled.value) {
    pinError.value = ''
    pinSuccess.value = ''
    if (newPin.value || confirmPin.value) {
      if (!newPin.value || newPin.value.length !== 4) { pinError.value = '请输入4位数字PIN码'; return }
      if (!/^\d{4}$/.test(newPin.value)) { pinError.value = 'PIN码必须是4位数字'; return }
      if (newPin.value !== confirmPin.value) { pinError.value = '两次输入不一致'; return }
      await store.setPin(newPin.value)
      pinSuccess.value = 'PIN码设置成功'
    } else {
      const hasPin = await store.isPinEnabled()
      if (!hasPin) { pinError.value = '请设置PIN码'; return }
    }
  }

  const settingsToSave = {
    apiSettings: {
      ...apiSettings.value
    },
    pinLockEnabled: pinLockEnabled.value,
    pinLock: pinLockEnabled.value ? 'set' : null
  }

  if (saveMode.value === 'temporary') {
    try {
      await window.electronAPI?.saveTempConfig?.(settingsToSave)
      testResult.value = { success: true, message: '✅ 已临时保存（关闭程序后自动清除）' }
    } catch (e) {
      testResult.value = { success: false, message: `❌ 临时保存失败：${e.message}` }
    }
  } else {
    await store.saveSettings(settingsToSave)
    testResult.value = { success: true, message: '✅ 设置已加密保存！' }
  }

  newPin.value = ''
  confirmPin.value = ''
}
</script>

<style scoped>
.settings-page {
  height: 100vh;
  overflow: hidden;
}

.settings-scroll {
  height: 100%;
  overflow-y: auto;
  padding: 40px;
  max-width: 720px;
  margin: 0 auto;
}

.settings-scroll::-webkit-scrollbar {
  width: 4px;
}

.settings-scroll::-webkit-scrollbar-track {
  background: transparent;
}

.settings-scroll::-webkit-scrollbar-thumb {
  background: rgba(232, 213, 163, 0.2);
  border-radius: 2px;
}

.page-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: 28px;
  font-weight: 600;
  color: #e8d5a3;
  letter-spacing: 4px;
  margin-bottom: 8px;
}

.page-subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.4);
}

.settings-card {
  padding: 28px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  margin-bottom: 20px;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #e8d5a3;
  margin-bottom: 24px;
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 8px;
}

.form-input,
.form-select {
  width: 100%;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  transition: border-color 0.2s ease, opacity 0.2s ease;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: rgba(232, 213, 163, 0.3);
}

.form-select:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.form-select {
  cursor: pointer;
}

.form-select option {
  background: #1a1638;
  color: rgba(255, 255, 255, 0.85);
}

.form-hint {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.35);
  margin-top: 6px;
}

.provider-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.provider-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 16px 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  transition: all 0.2s ease;
}

.provider-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.8);
}

.provider-btn.active {
  background: rgba(232, 213, 163, 0.12);
  border-color: rgba(232, 213, 163, 0.25);
  color: #e8d5a3;
}

.provider-icon {
  font-size: 24px;
}

.provider-name {
  font-size: 13px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  cursor: pointer;
}

.checkbox-input {
  width: 18px;
  height: 18px;
  accent-color: #e8d5a3;
}

.pin-section {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.pin-error {
  color: #fca5a5;
  font-size: 13px;
  margin-top: 8px;
}

.pin-success {
  color: #86efac;
  font-size: 13px;
  margin-top: 8px;
}

.test-btn {
  padding: 10px 24px;
  background: rgba(232, 213, 163, 0.1);
  border: 1px solid rgba(232, 213, 163, 0.2);
  border-radius: 10px;
  color: #e8d5a3;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.test-btn:hover:not(:disabled) {
  background: rgba(232, 213, 163, 0.18);
}

.test-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.test-result {
  margin-top: 12px;
  padding: 16px;
  border-radius: 10px;
  font-size: 14px;
}

.test-result.success {
  background: rgba(34, 197, 94, 0.1);
  color: #86efac;
}

.test-result.error {
  background: rgba(239, 68, 68, 0.1);
  color: #fca5a5;
}

.test-main {
  margin-bottom: 8px;
}

.test-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  margin-bottom: 8px;
}

.test-detail-item {
  display: flex;
  gap: 6px;
}

.detail-pass {
  color: #86efac;
}

.detail-fail {
  color: #fca5a5;
}

.test-suggestion {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.about-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.about-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.about-row span:first-child {
  color: rgba(255, 255, 255, 0.5);
}

.about-row span:last-child {
  color: rgba(255, 255, 255, 0.8);
}

.about-slogan {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.35);
}

.save-inline {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.save-mode-row {
  display: flex;
  gap: 20px;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
}

.radio-input {
  accent-color: #e8d5a3;
}

.save-btn {
  padding: 14px 40px;
  background: rgba(232, 213, 163, 0.12);
  border: 1px solid rgba(232, 213, 163, 0.25);
  border-radius: 12px;
  color: #e8d5a3;
  font-size: 15px;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.save-btn:hover {
  background: rgba(232, 213, 163, 0.2);
  transform: translateY(-1px);
}

.searchable-select {
  position: relative;
}

.searchable-select.disabled {
  opacity: 0.4;
  pointer-events: none;
}

.select-trigger {
  display: flex;
  align-items: center;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  overflow: hidden;
  transition: border-color 0.2s ease;
}

.select-trigger:focus-within {
  border-color: rgba(232, 213, 163, 0.3);
}

.select-search {
  flex: 1;
  padding: 12px 16px;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  outline: none;
}

.select-search::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.select-arrow {
  padding: 0 12px;
  color: rgba(255, 255, 255, 0.3);
  font-size: 10px;
  transition: transform 0.2s ease;
}

.select-arrow.open {
  transform: rotate(180deg);
}

.select-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin-top: 4px;
  background: #1a1638;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  max-height: 220px;
  overflow-y: auto;
  z-index: 100;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

.select-dropdown::-webkit-scrollbar {
  width: 4px;
}

.select-dropdown::-webkit-scrollbar-thumb {
  background: rgba(232, 213, 163, 0.2);
  border-radius: 2px;
}

.select-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.15s ease;
}

.select-option:hover {
  background: rgba(232, 213, 163, 0.08);
}

.select-option.active {
  background: rgba(232, 213, 163, 0.12);
  color: #e8d5a3;
}

.option-name {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.85);
}

.option-tag {
  font-size: 11px;
  padding: 2px 8px;
  background: rgba(232, 213, 163, 0.1);
  border-radius: 4px;
  color: rgba(232, 213, 163, 0.7);
}

.select-empty {
  padding: 16px;
  text-align: center;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.35);
}

.select-custom-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: background 0.15s ease;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.select-custom-option:hover {
  background: rgba(232, 213, 163, 0.08);
}

.select-custom-option .option-tag {
  background: rgba(100, 200, 255, 0.15);
  color: rgba(100, 200, 255, 0.8);
}

@media (max-width: 600px) {
  .provider-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .settings-scroll {
    padding: 24px;
  }
  .save-mode-row {
    flex-direction: column;
    gap: 8px;
  }
}
</style>

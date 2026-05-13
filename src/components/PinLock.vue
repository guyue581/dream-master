<template>
  <div class="pin-lock" v-if="!isUnlocked">
    <div class="lock-container">
      <div class="text-6xl mb-6">🔐</div>
      <h2 class="text-2xl font-bold text-ancient-gold mb-2">隐私保护</h2>
      <p class="text-ancient-cream/60 mb-6">请输入PIN码解锁</p>
      
      <!-- PIN显示 -->
      <div class="pin-display mb-6">
        <span
          v-for="n in 4"
          :key="n"
          :class="['pin-dot', { filled: pin.length >= n }]"
        >
          {{ pin.length >= n ? '●' : '○' }}
        </span>
      </div>
      
      <!-- 错误提示 -->
      <div v-if="errorMsg" class="error-msg mb-4">
        {{ errorMsg }}
      </div>
      
      <!-- 数字键盘 -->
      <div class="num-keypad">
        <button
          v-for="n in [1,2,3,4,5,6,7,8,9]"
          :key="n"
          class="num-btn"
          @click="inputNum(n)"
        >
          {{ n }}
        </button>
        <button class="num-btn empty"></button>
        <button class="num-btn" @click="inputNum(0)">0</button>
        <button class="num-btn delete" @click="deleteNum">
          ⌫
        </button>
      </div>
      
      <!-- 忘记PIN -->
      <button @click="showResetHint = true" class="text-sm text-ancient-cream/50 mt-6 hover:text-ancient-gold">
        忘记PIN码？
      </button>
    </div>
    
    <!-- 重置提示 -->
    <div v-if="showResetHint" class="reset-hint-overlay" @click.self="showResetHint = false">
      <div class="reset-hint-modal">
        <h3 class="text-xl font-bold text-ancient-gold mb-4">重置PIN码</h3>
        <p class="text-ancient-cream/80 mb-4">
          重置将清空所有梦境数据，此操作不可恢复。
        </p>
        <p class="text-ancient-cream/60 text-sm mb-4">
          如需保留数据，请联系开发者获取帮助。
        </p>
        <div class="flex gap-3">
          <button @click="showResetHint = false" class="btn-secondary flex-1">
            取消
          </button>
          <button @click="resetPin" class="btn-danger flex-1">
            确认重置
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAppStore } from '../stores/app'

const emit = defineEmits(['unlock'])
const store = useAppStore()

const pin = ref('')
const errorMsg = ref('')
const showResetHint = ref(false)
const isUnlocked = ref(false)

onMounted(async () => {
  await store.loadSettings()

  const enabled = await store.isPinEnabled()
  if (enabled) {
    isUnlocked.value = false
  } else {
    isUnlocked.value = true
    emit('unlock')
  }
})

function inputNum(num) {
  if (pin.value.length < 4) {
    pin.value += num.toString()
    errorMsg.value = ''

    if (pin.value.length === 4) {
      checkPin()
    }
  }
}

function deleteNum() {
  pin.value = pin.value.slice(0, -1)
  errorMsg.value = ''
}

async function checkPin() {
  const valid = await store.checkPin(pin.value)
  if (valid) {
    isUnlocked.value = true
    emit('unlock')
  } else {
    errorMsg.value = 'PIN码错误，请重试'
    pin.value = ''

    if (navigator.vibrate) {
      navigator.vibrate(200)
    }
  }
}

async function resetPin() {
  if (window.electronAPI?.saveSettings) {
    await window.electronAPI.saveSettings({
      pinLockEnabled: false,
      pinLock: null
    })
  }
  localStorage.clear()
  sessionStorage.clear()
  window.location.reload()
}
</script>

<style scoped>
.pin-lock {
  @apply fixed inset-0 flex items-center justify-center z-50;
  background: linear-gradient(135deg, #1a1025, #2d1f3d, #1a1025);
  min-height: 100vh;
}

.lock-container {
  @apply text-center p-8;
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.pin-display {
  @apply flex justify-center gap-4;
}

.pin-dot {
  @apply text-4xl text-ancient-gold/30 transition-all duration-200;
}

.pin-dot.filled {
  @apply text-ancient-gold;
  animation: dotPop 0.2s ease-out;
}

@keyframes dotPop {
  0% { transform: scale(0.5); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.error-msg {
  @apply text-red-400 text-sm;
  animation: shake 0.5s ease-out;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-10px); }
  40%, 80% { transform: translateX(10px); }
}

.num-keypad {
  @apply grid grid-cols-3 gap-3 max-w-xs mx-auto;
}

.num-btn {
  @apply w-16 h-16 rounded-full text-2xl font-bold transition-all;
  background: rgba(201, 168, 76, 0.1);
  border: 1px solid rgba(201, 168, 76, 0.2);
  color: #c9a84c;
}

.num-btn:hover {
  @apply bg-ancient-gold/20;
}

.num-btn:active {
  @apply scale-95;
}

.num-btn.empty {
  @apply bg-transparent border-transparent;
}

.num-btn.delete {
  @apply text-xl;
  background: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

.num-btn.delete:hover {
  @apply bg-red-500/20;
}

.reset-hint-overlay {
  @apply fixed inset-0 flex items-center justify-center;
  z-index: 60;
  background: rgba(0, 0, 0, 0.8);
}

.reset-hint-modal {
  @apply p-6 rounded-2xl max-w-sm mx-4;
  background: linear-gradient(135deg, #2d1f3d, #1a1025);
  border: 1px solid rgba(201, 168, 76, 0.2);
  animation: popIn 0.3s ease-out;
}

@keyframes popIn {
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.btn-secondary {
  @apply px-4 py-2 rounded-lg transition-all;
  background: rgba(255, 255, 255, 0.1);
  color: #c9a84c;
}

.btn-secondary:hover {
  @apply bg-white/10;
}

.btn-danger {
  @apply px-4 py-2 rounded-lg transition-all;
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.btn-danger:hover {
  @apply bg-red-500/30;
}
</style>

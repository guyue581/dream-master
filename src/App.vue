<template>
  <div class="app-container" :class="{ 'light-theme': !isDarkTheme }">
    <PinLock v-if="showPinLock" @unlock="handleUnlock" />

    <template v-else>
      <!-- 侧边栏导航 -->
      <aside class="sidebar">
        <div class="sidebar-brand">
          <div class="brand-icon">🌙</div>
          <div class="brand-text">
            <div class="brand-name">解梦</div>
            <div class="brand-sub">探索潜意识</div>
          </div>
        </div>

        <nav class="sidebar-nav">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="nav-link"
            :class="{ active: $route.path === item.path }"
          >
            <span class="nav-icon">{{ item.icon }}</span>
            <span class="nav-label">{{ item.label }}</span>
          </router-link>
        </nav>

        <div class="sidebar-footer">
          <div class="developer">古月开发</div>
          <div class="version">v1.2.0</div>
          <div class="disclaimer">本软件仅供娱乐参考，解梦结果不构成任何医学、心理或法律建议。如有健康问题，请咨询专业医生。</div>
        </div>
      </aside>

      <!-- 主内容区 -->
      <main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useAppStore } from './stores/app'
import PinLock from './components/PinLock.vue'

const store = useAppStore()
const isDarkTheme = computed(() => store.isDarkTheme)
const showPinLock = ref(false)

const navItems = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/interpret', label: '解梦', icon: '🔮' },
  { path: '/journal', label: '日记', icon: '📔' },
  { path: '/dictionary', label: '词典', icon: '📖' },
  { path: '/settings', label: '设置', icon: '⚙️' }
]

onMounted(async () => {
  await store.loadSettings()
  const pinEnabled = await store.isPinEnabled()
  if (pinEnabled) showPinLock.value = true
})

function handleUnlock() {
  showPinLock.value = false
}
</script>

<style scoped>
.app-container {
  display: flex;
  min-height: 100vh;
  background: #0c0a1a;
}

.light-theme {
  background: #f5f0e8;
}

/* 侧边栏 */
.sidebar {
  width: 200px;
  background: rgba(16, 14, 36, 0.95);
  border-right: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 100;
}

.light-theme .sidebar {
  background: rgba(250, 248, 244, 0.95);
  border-right-color: rgba(0, 0, 0, 0.08);
}

.sidebar-brand {
  padding: 28px 20px 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.light-theme .sidebar-brand {
  border-bottom-color: rgba(0, 0, 0, 0.08);
}

.brand-icon {
  font-size: 24px;
  line-height: 1;
}

.brand-text {
  line-height: 1.2;
}

.brand-name {
  font-size: 18px;
  font-weight: 700;
  color: #e8d5a3;
  letter-spacing: 2px;
}

.light-theme .brand-name {
  color: #5a4a2a;
}

.brand-sub {
  font-size: 11px;
  color: rgba(232, 213, 163, 0.5);
  letter-spacing: 1px;
}

.light-theme .brand-sub {
  color: rgba(90, 74, 42, 0.5);
}

/* 导航 */
.sidebar-nav {
  flex: 1;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.55);
  font-size: 14px;
  transition: all 0.2s ease;
  text-decoration: none;
}

.light-theme .nav-link {
  color: rgba(0, 0, 0, 0.55);
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.85);
}

.light-theme .nav-link:hover {
  background: rgba(0, 0, 0, 0.04);
  color: rgba(0, 0, 0, 0.85);
}

.nav-link.active {
  background: rgba(232, 213, 163, 0.12);
  color: #e8d5a3;
  font-weight: 500;
}

.light-theme .nav-link.active {
  background: rgba(90, 74, 42, 0.08);
  color: #5a4a2a;
}

.nav-icon {
  font-size: 16px;
  width: 20px;
  text-align: center;
}

/* 底部 */
.sidebar-footer {
  padding: 16px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  text-align: center;
}

.light-theme .sidebar-footer {
  border-top-color: rgba(0, 0, 0, 0.08);
}

.developer {
  font-size: 12px;
  color: rgba(232, 213, 163, 0.5);
  margin-bottom: 4px;
}

.light-theme .developer {
  color: rgba(90, 74, 42, 0.5);
}

.version {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.25);
}

.light-theme .version {
  color: rgba(0, 0, 0, 0.3);
}

.disclaimer {
  margin-top: 12px;
  padding: 10px 12px;
  background: rgba(255, 200, 50, 0.08);
  border: 1px solid rgba(255, 200, 50, 0.2);
  border-radius: 8px;
  font-size: 12px;
  color: rgba(255, 200, 100, 0.85);
  font-weight: 500;
  line-height: 1.6;
  text-align: left;
}

.light-theme .disclaimer {
  background: rgba(180, 140, 40, 0.08);
  border-color: rgba(180, 140, 40, 0.2);
  color: rgba(140, 100, 20, 0.9);
}

/* 主内容区 */
.main-content {
  flex: 1;
  margin-left: 200px;
  height: 100vh;
  overflow-y: auto;
  padding: 0;
}

/* 页面过渡 */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>

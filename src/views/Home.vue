<template>
  <div class="home-page">
    <!-- Hero 区域 -->
    <section class="hero">
      <div class="hero-content">
        <div class="hero-moon">🌙</div>
        <h1 class="hero-title">解梦</h1>
        <p class="hero-subtitle">穿越潜意识的迷雾，揭示命运的启示</p>
        <button class="hero-cta" @click="quickInterpret">
          <span>开始解梦</span>
          <span class="cta-arrow">→</span>
        </button>
      </div>
      <div class="hero-stars">
        <span v-for="n in 20" :key="n" class="star" :style="starStyle(n)">✦</span>
      </div>
    </section>

    <!-- 模式选择 -->
    <section class="modes-section">
      <div class="section-header">
        <h2 class="section-title">选择解读方式</h2>
        <p class="section-desc">西方心理学与中国传统智慧，双轨并行</p>
      </div>
      <div class="modes-grid">
        <div class="mode-card" @click="startInterpret('freudian')">
          <div class="mode-icon">🧠</div>
          <h3 class="mode-name">弗洛伊德派</h3>
          <p class="mode-desc">潜意识分析 · 童年创伤 · 压抑欲望</p>
          <div class="mode-tag">西方心理学</div>
        </div>
        <div class="mode-card" @click="startInterpret('jungian')">
          <div class="mode-icon">🏛️</div>
          <h3 class="mode-name">荣格派</h3>
          <p class="mode-desc">集体无意识 · 原型象征 · 自性化</p>
          <div class="mode-tag">分析心理学</div>
        </div>
        <div class="mode-card" @click="startInterpret('mystical')">
          <div class="mode-icon">🔮</div>
          <h3 class="mode-name">玄学派</h3>
          <p class="mode-desc">周公解梦 · 吉凶判断 · 风水方位</p>
          <div class="mode-tag">中国传统</div>
        </div>
      </div>
    </section>

    <!-- 功能入口 -->
    <section class="features-section">
      <div class="section-header">
        <h2 class="section-title">探索更多</h2>
      </div>
      <div class="features-grid">
        <router-link
          v-for="feature in features"
          :key="feature.path"
          :to="feature.path"
          class="feature-item"
        >
          <span class="feature-icon">{{ feature.icon }}</span>
          <div class="feature-info">
            <h4 class="feature-name">{{ feature.name }}</h4>
            <p class="feature-desc">{{ feature.desc }}</p>
          </div>
          <span class="feature-arrow">›</span>
        </router-link>
      </div>
    </section>

    <!-- 每日提示 -->
    <section class="tip-section">
      <div class="tip-card">
        <div class="tip-label">💡 今日提示</div>
        <p class="tip-text">{{ dailyTip }}</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const features = [
  { path: '/journal', icon: '📔', name: '梦境日记', desc: '记录与管理您的梦境' },
  { path: '/dictionary', icon: '📖', name: '梦境词典', desc: '78+ 常见梦境解析' }
]

const tips = [
  '梦是通往潜意识的桥梁，记录梦境是自我探索的开始。',
  '相同的梦境符号在不同文化中可能有不同的含义。',
  '反复出现的梦境往往蕴含着重要的潜意识信息。',
  '梦境的情感比细节更能揭示其真实含义。',
  '早晨醒来后立即记录梦境，能获得更清晰的记忆。',
  '梦境配图仅供参考，真正的解读在于您自己的感受。'
]

const dailyTip = ref(tips[Math.floor(Date.now() / 86400000) % tips.length])

function quickInterpret() {
  const hour = new Date().getHours()
  const mode = (hour >= 6 && hour < 18) ? 'freudian' : 'mystical'
  router.push({ path: '/interpret', query: { mode, quick: 'true' } })
}

function startInterpret(mode) {
  router.push({ path: '/interpret', query: { mode } })
}

function starStyle(n) {
  const top = Math.random() * 80 + 10
  const left = Math.random() * 90 + 5
  const delay = Math.random() * 4
  const size = Math.random() * 0.5 + 0.5
  return {
    top: `${top}%`,
    left: `${left}%`,
    animationDelay: `${delay}s`,
    fontSize: `${size}rem`,
    opacity: Math.random() * 0.4 + 0.2
  }
}
</script>

<style scoped>
.home-page {
  color: rgba(255, 255, 255, 0.9);
}

/* Hero */
.hero {
  position: relative;
  height: 100vh;
  min-height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(ellipse at 50% 30%, #1a1638 0%, #0c0a1a 70%);
}

.hero-content {
  text-align: center;
  z-index: 2;
}

.hero-moon {
  font-size: 80px;
  margin-bottom: 24px;
  animation: moonFloat 4s ease-in-out infinite;
  filter: drop-shadow(0 0 40px rgba(232, 213, 163, 0.3));
}

@keyframes moonFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

.hero-title {
  font-size: 72px;
  font-weight: 700;
  color: #e8d5a3;
  letter-spacing: 16px;
  margin-bottom: 16px;
  text-shadow: 0 0 60px rgba(232, 213, 163, 0.2);
}

.hero-subtitle {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.45);
  letter-spacing: 4px;
  margin-bottom: 48px;
}

.hero-cta {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 16px 40px;
  background: rgba(232, 213, 163, 0.1);
  border: 1px solid rgba(232, 213, 163, 0.25);
  border-radius: 100px;
  color: #e8d5a3;
  font-size: 16px;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.hero-cta:hover {
  background: rgba(232, 213, 163, 0.18);
  border-color: rgba(232, 213, 163, 0.4);
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(232, 213, 163, 0.15);
}

.cta-arrow {
  transition: transform 0.3s ease;
}

.hero-cta:hover .cta-arrow {
  transform: translateX(4px);
}

/* 星星背景 */
.hero-stars {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.star {
  position: absolute;
  color: rgba(232, 213, 163, 0.6);
  animation: starTwinkle 3s ease-in-out infinite;
}

@keyframes starTwinkle {
  0%, 100% { opacity: 0.2; }
  50% { opacity: 0.8; }
}

/* 模式选择 */
.modes-section {
  padding: 100px 60px;
  max-width: 1200px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.section-title {
  font-size: 32px;
  font-weight: 600;
  color: #e8d5a3;
  letter-spacing: 4px;
  margin-bottom: 12px;
}

.section-desc {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.4);
  letter-spacing: 2px;
}

.modes-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.mode-card {
  padding: 48px 32px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.mode-card:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(232, 213, 163, 0.2);
  transform: translateY(-4px);
}

.mode-icon {
  font-size: 48px;
  margin-bottom: 20px;
}

.mode-name {
  font-size: 20px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 8px;
}

.mode-desc {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.45);
  margin-bottom: 20px;
  line-height: 1.6;
}

.mode-tag {
  display: inline-block;
  padding: 6px 16px;
  background: rgba(232, 213, 163, 0.08);
  border-radius: 100px;
  font-size: 12px;
  color: rgba(232, 213, 163, 0.7);
  letter-spacing: 1px;
}

/* 功能入口 */
.features-section {
  padding: 0 60px 100px;
  max-width: 1200px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s ease;
}

.feature-item:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.12);
}

.feature-icon {
  font-size: 24px;
  width: 40px;
  text-align: center;
}

.feature-info {
  flex: 1;
}

.feature-name {
  font-size: 15px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 2px;
}

.feature-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.4);
}

.feature-arrow {
  font-size: 20px;
  color: rgba(255, 255, 255, 0.25);
  transition: transform 0.2s ease;
}

.feature-item:hover .feature-arrow {
  transform: translateX(4px);
  color: rgba(232, 213, 163, 0.5);
}

/* 每日提示 */
.tip-section {
  padding: 0 60px 80px;
  max-width: 1200px;
  margin: 0 auto;
}

.tip-card {
  padding: 32px 40px;
  background: rgba(232, 213, 163, 0.05);
  border: 1px solid rgba(232, 213, 163, 0.1);
  border-radius: 16px;
  text-align: center;
}

.tip-label {
  font-size: 12px;
  color: rgba(232, 213, 163, 0.6);
  letter-spacing: 2px;
  margin-bottom: 12px;
  text-transform: uppercase;
}

.tip-text {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
  font-style: italic;
  line-height: 1.8;
}

/* 响应式 */
@media (max-width: 900px) {
  .modes-grid {
    grid-template-columns: 1fr;
  }
  .features-grid {
    grid-template-columns: 1fr;
  }
  .hero-title {
    font-size: 48px;
  }
  .modes-section,
  .features-section,
  .tip-section {
    padding-left: 24px;
    padding-right: 24px;
  }
}
</style>

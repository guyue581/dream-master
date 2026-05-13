<template>
  <div class="image-generator-page max-w-4xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gradient-gold mb-2">🎨 梦境配图生成</h1>
      <p class="text-ancient-cream/60">AI根据梦境描述生成神秘画面</p>
    </div>

    <!-- 说明 -->
    <div class="p-6 rounded-xl golden-border bg-ancient-purple/30 mb-8">
      <h2 class="text-lg font-bold text-ancient-gold mb-4">✨ 功能说明</h2>
      <ul class="space-y-2 text-ancient-cream/70 text-sm">
        <li>• 输入你的梦境描述，AI将为你生成一幅神秘的梦境画面</li>
        <li>• 支持中文梦境描述</li>
        <li>• 生成图片可保存到本地</li>
        <li>• 请注意：AI生成的图片仅供参考和艺术欣赏</li>
      </ul>
    </div>

    <!-- 输入区域 -->
    <div class="p-8 rounded-xl golden-border golden-glow bg-ancient-purple/30 mb-8">
      <h3 class="text-lg font-bold text-ancient-gold mb-4">📝 描述你的梦境</h3>
      
      <textarea
        v-model="dreamDescription"
        placeholder="描述你想要生成的梦境画面...&#10;&#10;例如：一轮圆月照耀着古老的竹林，烟雾缭绕，一位身着古装的女子站在小桥流水旁..."
        class="input-ancient w-full h-40 p-4 rounded-xl resize-none focus:outline-none"
      ></textarea>

      <!-- 风格选择 -->
      <div class="mt-6">
        <label class="block text-sm text-ancient-cream/70 mb-3">选择风格</label>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button
            v-for="style in styles"
            :key="style.value"
            @click="selectedStyle = style.value"
            class="p-3 rounded-lg border transition-all text-center"
            :class="selectedStyle === style.value
              ? 'border-ancient-gold bg-ancient-gold/20 text-ancient-gold'
              : 'border-ancient-gold/20 text-ancient-cream/60 hover:border-ancient-gold/50'"
          >
            <div class="text-2xl mb-1">{{ style.icon }}</div>
            <div class="text-xs">{{ style.label }}</div>
          </button>
        </div>
      </div>

      <div class="mt-6 flex justify-end">
        <button
          @click="generateImage"
          :disabled="!dreamDescription.trim() || isGenerating"
          class="btn-ancient px-8 py-3 bg-gradient-to-r from-ancient-gold to-ancient-dark-gold text-ancient-black font-bold rounded-full disabled:opacity-50"
        >
          {{ isGenerating ? '生成中...' : '生成图片 🎨' }}
        </button>
      </div>
    </div>

    <!-- 生成结果 -->
    <div v-if="generatedImage" class="p-8 rounded-xl golden-border golden-glow bg-ancient-purple/30">
      <div class="flex justify-between items-center mb-6">
        <h3 class="text-lg font-bold text-ancient-gold">✨ 生成结果</h3>
        <div class="flex gap-2">
          <button
            @click="downloadImage"
            class="px-4 py-2 text-sm rounded-lg bg-ancient-gold/20 text-ancient-gold hover:bg-ancient-gold/30 transition-all"
          >
            💾 保存图片
          </button>
          <button
            @click="shareImage"
            class="px-4 py-2 text-sm rounded-lg bg-ancient-gold/20 text-ancient-gold hover:bg-ancient-gold/30 transition-all"
          >
            📤 分享
          </button>
        </div>
      </div>

      <div class="rounded-xl overflow-hidden bg-ancient-black/50">
        <img 
          :src="generatedImage" 
          alt="生成的梦境图片"
          class="w-full h-auto"
        />
      </div>

      <p class="mt-4 text-sm text-ancient-cream/50 text-center">
        AI生成的图片，仅供参考和艺术欣赏
      </p>
    </div>

    <!-- 提示 -->
    <div v-if="!generatedImage && !isGenerating" class="text-center py-16">
      <div class="text-6xl mb-4">🖼️</div>
      <p class="text-ancient-cream/50">输入梦境描述，开始生成神秘画面</p>
    </div>

    <!-- 错误提示 -->
    <div v-if="errorMessage" class="mt-6 p-4 rounded-xl bg-red-900/30 border border-red-500/50 text-red-200">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'

const store = useAppStore()

const dreamDescription = ref('')
const selectedStyle = ref('chinese')
const isGenerating = ref(false)
const generatedImage = ref(null)
const errorMessage = ref('')

// 检查是否有待处理的梦境描述
onMounted(() => {
  const pendingDream = localStorage.getItem('pendingDreamImage')
  if (pendingDream) {
    dreamDescription.value = pendingDream
    localStorage.removeItem('pendingDreamImage')
  }
})

const styles = [
  { value: 'chinese', label: '中国古风', icon: '🏯' },
  { value: 'mystical', label: '神秘魔幻', icon: '✨' },
  { value: 'ink', label: '水墨画风', icon: '🖌️' },
  { value: 'fantasy', label: '梦幻风格', icon: '🌈' }
]

const stylePrompts = {
  chinese: '中国古风水墨风格，古典韵味，仙侠意境',
  mystical: '神秘魔幻风格，科幻元素，超现实主义',
  ink: '水墨画风格，简约意境，中国传统文化',
  fantasy: '梦幻童话风格，色彩斑斓，浪漫氛围'
}

async function generateImage() {
  if (!dreamDescription.value.trim()) return

  isGenerating.value = true
  errorMessage.value = ''

  try {
    const apiSettings = store.settings.apiSettings
    const hasAuth = apiSettings?.apiKey || (apiSettings?.accessKeyId && apiSettings?.secretAccessKey)
    if (!hasAuth) {
      errorMessage.value = '请先在设置中配置API Key 或 AK/SK'
      return
    }

    const prompt = `请根据以下梦境描述，用文字描绘一幅画面的构图和色彩，我会用这段描述来生成图片。

梦境描述：${dreamDescription.value}
风格要求：${stylePrompts[selectedStyle.value]}

请用简洁的英文描述画面内容（100字以内），包括主体、场景、色调、氛围。只输出英文描述，不要其他内容。`

    let model = apiSettings.model
    if (apiSettings.provider === 'doubao' && apiSettings.endpointId) {
      model = apiSettings.endpointId
    } else if (apiSettings.customModel) {
      model = apiSettings.customModel
    }
    if (!model) {
      const defaults = {
        deepseek: 'deepseek-v4-flash',
        qwen: 'qwen3-max',
        silicon: 'deepseek-ai/DeepSeek-V3',
        doubao: 'doubao-1.5-pro-256k'
      }
      model = defaults[apiSettings.provider] || 'deepseek-v4-flash'
    }

    const content = await store.callApi({
      provider: apiSettings.provider,
      baseUrl: apiSettings.baseUrl,
      apiKey: apiSettings.apiKey,
      model,
      messages: [
        { role: 'system', content: 'You are an AI that describes dream scenes as image prompts. Output only the English description.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.9,
      maxTokens: 200,
      accessKeyId: apiSettings.accessKeyId,
      secretAccessKey: apiSettings.secretAccessKey,
      endpointId: apiSettings.endpointId
    })

    const imagePrompt = content.trim()
    if (!imagePrompt) {
      errorMessage.value = '无法生成图片描述，请重试'
      return
    }

    generatedImage.value = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(imagePrompt)}&image_size=landscape_16_9`
    
  } catch (error) {
    console.error('生成失败:', error)
    errorMessage.value = error.message || '图片生成失败，请稍后重试'
  } finally {
    isGenerating.value = false
  }
}

function downloadImage() {
  if (!generatedImage.value) return
  
  // 创建下载链接
  const link = document.createElement('a')
  link.href = generatedImage.value
  link.download = `梦境配图_${Date.now()}.png`
  link.click()
}

function shareImage() {
  if (!generatedImage.value) return
  
  if (navigator.share) {
    navigator.share({
      title: '我的梦境配图',
      text: dreamDescription.value,
      url: generatedImage.value
    })
  } else {
    // 复制图片到剪贴板
    alert('浏览器不支持分享功能，请手动保存图片')
  }
}
</script>

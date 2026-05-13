import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const HISTORY_STORAGE_KEY = 'dream-interpreter-history'
const FAVORITES_STORAGE_KEY = 'dream-interpreter-favorites'

function loadFromLocalStorage(key, defaultValue) {
  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch (e) {
    console.warn('读取 localStorage 失败:', key, e)
  }
  return defaultValue
}

function saveToLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.warn('写入 localStorage 失败:', key, e)
  }
}

export const useAppStore = defineStore('app', () => {
  const settings = ref({
    apiSettings: {
      provider: 'deepseek',
      apiKey: '',
      baseUrl: 'https://api.deepseek.com/v1',
      model: 'deepseek-v4-flash',
      endpointId: '',
      accessKeyId: '',
      secretAccessKey: '',
      customModel: ''
    },
    theme: 'dark',
    pinLockEnabled: false
  })

  const history = ref([])
  const favorites = ref([])
  const currentInterpretation = ref(null)
  const isLoading = ref(false)

  async function loadSettings() {
    try {
      if (window.electronAPI) {
        const data = await window.electronAPI.getAllSettings()
        if (data) {
          if (data.apiSettings) settings.value.apiSettings = { ...settings.value.apiSettings, ...data.apiSettings }
          if (data.theme) settings.value.theme = data.theme
          if (data.pinLockEnabled !== undefined) settings.value.pinLockEnabled = data.pinLockEnabled
          if (Array.isArray(data.history) && data.history.length > 0) {
            history.value = data.history
            saveToLocalStorage(HISTORY_STORAGE_KEY, data.history)
          } else {
            const localHistory = loadFromLocalStorage(HISTORY_STORAGE_KEY, [])
            if (localHistory.length > 0) {
              history.value = localHistory
            }
          }
          if (Array.isArray(data.favorites) && data.favorites.length > 0) {
            favorites.value = data.favorites
            saveToLocalStorage(FAVORITES_STORAGE_KEY, data.favorites)
          } else {
            const localFavorites = loadFromLocalStorage(FAVORITES_STORAGE_KEY, [])
            if (localFavorites.length > 0) {
              favorites.value = localFavorites
            }
          }
        }
        // 临时配置优先级高于长期保存的配置
        try {
          const tempConfig = await window.electronAPI.getTempConfig()
          if (tempConfig?.apiSettings) {
            settings.value.apiSettings = { ...settings.value.apiSettings, ...tempConfig.apiSettings }
            console.log('已加载临时API配置')
          }
        } catch (tempErr) {
          console.warn('读取临时配置失败:', tempErr.message)
        }
      } else {
        history.value = loadFromLocalStorage(HISTORY_STORAGE_KEY, [])
        favorites.value = loadFromLocalStorage(FAVORITES_STORAGE_KEY, [])
      }
    } catch (e) {
      console.error('加载设置失败:', e)
      history.value = loadFromLocalStorage(HISTORY_STORAGE_KEY, [])
      favorites.value = loadFromLocalStorage(FAVORITES_STORAGE_KEY, [])
    }
  }

  async function saveSettings(newSettings) {
    try {
      if (window.electronAPI) {
        await window.electronAPI.saveSettings(newSettings)
      }
      if (newSettings.apiSettings) settings.value.apiSettings = { ...settings.value.apiSettings, ...newSettings.apiSettings }
      if (newSettings.theme) settings.value.theme = newSettings.theme
      if (newSettings.pinLockEnabled !== undefined) settings.value.pinLockEnabled = newSettings.pinLockEnabled
      if (newSettings.history) {
        history.value = newSettings.history
        saveToLocalStorage(HISTORY_STORAGE_KEY, newSettings.history)
      }
    } catch (e) {
      console.error('保存设置失败:', e)
      throw e
    }
  }

  async function checkPin(pin) {
    if (!pin || pin.length !== 4) return false
    try {
      if (window.electronAPI) {
        return await window.electronAPI.checkPin(pin)
      }
    } catch (e) {
      console.error('PIN验证失败:', e)
    }
    return false
  }

  async function setPin(pin) {
    if (!pin || pin.length !== 4) return false
    try {
      if (window.electronAPI) {
        return await window.electronAPI.setPin(pin)
      }
    } catch (e) {
      console.error('设置PIN失败:', e)
    }
    return false
  }

  async function isPinEnabled() {
    try {
      if (window.electronAPI) {
        return await window.electronAPI.isPinEnabled()
      }
    } catch (e) {
      console.error('检查PIN状态失败:', e)
    }
    return false
  }

  async function callApi(params) {
    if (!params) {
      throw new Error('API参数不完整')
    }
    const hasAuth = params.apiKey || (params.accessKeyId && params.secretAccessKey)
    if (!hasAuth) {
      throw new Error('API参数不完整：请配置 API Key 或 AK/SK')
    }
    try {
      if (window.electronAPI) {
        return await window.electronAPI.callApi(params)
      }
      throw new Error('API不可用')
    } catch (e) {
      console.error('API调用失败:', e)
      throw e
    }
  }

  async function addHistory(item) {
    if (!item) {
      console.warn('addHistory: item 为空')
      return
    }
    const newItem = {
      id: Date.now(),
      ...item,
      createdAt: new Date().toISOString()
    }
    history.value = [newItem, ...history.value]
    saveToLocalStorage(HISTORY_STORAGE_KEY, history.value)
    try {
      if (window.electronAPI && window.electronAPI.addHistory) {
        const updated = await window.electronAPI.addHistory(item)
        if (Array.isArray(updated) && updated.length > 0) {
          history.value = updated
          saveToLocalStorage(HISTORY_STORAGE_KEY, updated)
        }
      }
    } catch (e) {
      console.warn('同步到主进程失败，数据已保存到本地:', e.message)
    }
  }

  async function deleteHistory(id) {
    history.value = history.value.filter(h => h.id !== id)
    saveToLocalStorage(HISTORY_STORAGE_KEY, history.value)
    try {
      if (window.electronAPI && window.electronAPI.deleteHistory) {
        const updated = await window.electronAPI.deleteHistory(id)
        if (Array.isArray(updated)) {
          history.value = updated
          saveToLocalStorage(HISTORY_STORAGE_KEY, updated)
        }
      }
    } catch (e) {
      console.warn('同步删除到主进程失败:', e.message)
    }
  }

  async function clearHistory() {
    history.value = []
    saveToLocalStorage(HISTORY_STORAGE_KEY, [])
    try {
      if (window.electronAPI) {
        await window.electronAPI.clearHistory()
      }
    } catch (e) {
      console.warn('同步清空到主进程失败:', e.message)
    }
  }

  async function toggleFavorite(dreamKey) {
    if (!dreamKey) return
    const idx = favorites.value.indexOf(dreamKey)
    if (idx > -1) {
      favorites.value = favorites.value.filter(f => f !== dreamKey)
    } else {
      favorites.value = [...favorites.value, dreamKey]
    }
    saveToLocalStorage(FAVORITES_STORAGE_KEY, favorites.value)
    try {
      if (window.electronAPI) {
        const updated = await window.electronAPI.toggleFavorite(dreamKey)
        if (Array.isArray(updated)) {
          favorites.value = updated
          saveToLocalStorage(FAVORITES_STORAGE_KEY, updated)
        }
      }
    } catch (e) {
      console.warn('同步收藏到主进程失败:', e.message)
    }
  }

  const isDarkTheme = computed(() => settings.value.theme === 'dark')

  return {
    settings,
    history,
    favorites,
    currentInterpretation,
    isLoading,
    loadSettings,
    saveSettings,
    checkPin,
    setPin,
    isPinEnabled,
    callApi,
    addHistory,
    deleteHistory,
    clearHistory,
    toggleFavorite,
    isDarkTheme
  }
})

const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  getStore: (key) => ipcRenderer.invoke('get-store', key),
  setStore: (key, value) => ipcRenderer.invoke('set-store', key, value),
  getAllSettings: () => ipcRenderer.invoke('get-all-settings'),
  saveSettings: (settings) => ipcRenderer.invoke('save-settings', settings),

  checkPin: (pin) => ipcRenderer.invoke('check-pin', pin),
  setPin: (pin) => ipcRenderer.invoke('set-pin', pin),
  isPinEnabled: () => ipcRenderer.invoke('is-pin-enabled'),

  callApi: (params) => ipcRenderer.invoke('call-api', params),

  addHistory: (item) => ipcRenderer.invoke('add-history', item),
  deleteHistory: (id) => ipcRenderer.invoke('delete-history', id),
  clearHistory: () => ipcRenderer.invoke('clear-history'),

  toggleFavorite: (dreamKey) => ipcRenderer.invoke('toggle-favorite', dreamKey),

  getCustomTags: () => ipcRenderer.invoke('get-custom-tags'),
  saveCustomTags: (tags) => ipcRenderer.invoke('save-custom-tags', tags),

  showSaveDialog: (options) => ipcRenderer.invoke('show-save-dialog', options),
  openExternal: (url) => ipcRenderer.invoke('open-external', url),

  saveTempConfig: (settings) => ipcRenderer.invoke('save-temp-config', settings),
  getTempConfig: () => ipcRenderer.invoke('get-temp-config'),
  clearTempConfig: () => ipcRenderer.invoke('clear-temp-config')
})

if (typeof window !== 'undefined' && !window.electronAPI) {
  const localStorageKey = 'dream-interpreter-data'

  const getStorageData = () => {
    try {
      const data = localStorage.getItem(localStorageKey)
      return data ? JSON.parse(data) : {
        apiSettings: { provider: 'deepseek', apiKey: '', baseUrl: 'https://api.deepseek.com/v1' },
        theme: 'dark',
        pinLockEnabled: false,
        pinLockHash: '',
        history: [],
        favorites: [],
        customTags: []
      }
    } catch (e) {
      return {
        apiSettings: { provider: 'deepseek', apiKey: '', baseUrl: 'https://api.deepseek.com/v1' },
        theme: 'dark',
        pinLockEnabled: false,
        pinLockHash: '',
        history: [],
        favorites: [],
        customTags: []
      }
    }
  }

  const setStorageData = (data) => {
    try {
      localStorage.setItem(localStorageKey, JSON.stringify(data))
    } catch (e) {
      console.error('存储失败:', e)
    }
  }

  async function sha256(message) {
    const msgBuffer = new TextEncoder().encode(message)
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer)
    const hashArray = Array.from(new Uint8Array(hashBuffer))
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
  }

  window.electronAPI = {
    getStore: (key) => getStorageData()[key],
    setStore: (key, value) => {
      const data = getStorageData()
      data[key] = value
      setStorageData(data)
      return true
    },
    getAllSettings: () => getStorageData(),
    saveSettings: (settings) => {
      const data = getStorageData()
      if (settings.apiSettings) data.apiSettings = settings.apiSettings
      if (settings.theme) data.theme = settings.theme
      if (settings.pinLockEnabled !== undefined) data.pinLockEnabled = settings.pinLockEnabled
      if (settings.pinLockHash) data.pinLockHash = settings.pinLockHash
      if (settings.pinLock === null || settings.pinLock === false) {
        data.pinLockHash = ''
        data.pinLockEnabled = false
      }
      if (settings.history) data.history = settings.history
      if (settings.favorites) data.favorites = settings.favorites
      setStorageData(data)
      return true
    },
    checkPin: async (pin) => {
      const data = getStorageData()
      if (!data.pinLockHash) return false
      const hash = await sha256(pin + '_dream_salt')
      return hash === data.pinLockHash
    },
    setPin: async (pin) => {
      const data = getStorageData()
      data.pinLockHash = await sha256(pin + '_dream_salt')
      data.pinLockEnabled = true
      setStorageData(data)
      return true
    },
    isPinEnabled: () => {
      const data = getStorageData()
      return !!(data.pinLockEnabled && data.pinLockHash)
    },
    callApi: async (params) => {
      const { provider, baseUrl, apiKey, model, messages, temperature, maxTokens } = params
      if (!apiKey) throw new Error('请先在设置中配置API Key')

      const models = {
        deepseek: 'deepseek-chat',
        qwen: 'qwen-plus',
        silicon: 'Qwen/Qwen2.5-7B-Instruct'
      }

      const baseUrls = {
        deepseek: 'https://api.deepseek.com/v1',
        qwen: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
        silicon: 'https://api.siliconflow.cn/v1'
      }

      const response = await fetch(`${baseUrl || baseUrls[provider]}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: model || models[provider],
          messages,
          temperature: temperature || 0.8,
          max_tokens: maxTokens || 2000
        })
      })

      const data = await response.json()
      if (data.error) throw new Error(data.error.message || 'API调用失败')
      return data.choices[0].message.content
    },
    addHistory: (item) => {
      const data = getStorageData()
      const history = data.history || []
      history.unshift({
        id: Date.now(),
        ...item,
        createdAt: new Date().toISOString()
      })
      if (history.length > 500) {
        data.history = history.slice(0, 500)
      } else {
        data.history = history
      }
      setStorageData(data)
      return data.history
    },
    deleteHistory: (id) => {
      const data = getStorageData()
      const history = (data.history || []).filter(item => item.id !== id)
      data.history = history
      setStorageData(data)
      return history
    },
    clearHistory: () => {
      const data = getStorageData()
      data.history = []
      setStorageData(data)
      return []
    },
    toggleFavorite: (dreamKey) => {
      const data = getStorageData()
      const favorites = data.favorites || []
      const index = favorites.indexOf(dreamKey)
      if (index > -1) {
        favorites.splice(index, 1)
      } else {
        favorites.push(dreamKey)
      }
      data.favorites = favorites
      setStorageData(data)
      return favorites
    },
    getCustomTags: () => {
      const data = getStorageData()
      return data.customTags || []
    },
    saveCustomTags: (tags) => {
      const data = getStorageData()
      data.customTags = tags
      setStorageData(data)
      return true
    },
    showSaveDialog: async (options) => {
      const filename = options.defaultPath || 'dream-image.png'
      return { canceled: false, filePath: filename }
    },
    openExternal: (url) => {
      window.open(url, '_blank')
    },
    saveTempConfig: (settings) => {
      window._dreamTempConfig = settings
      return true
    },
    getTempConfig: () => window._dreamTempConfig || null,
    clearTempConfig: () => {
      window._dreamTempConfig = null
      return true
    }
  }
}

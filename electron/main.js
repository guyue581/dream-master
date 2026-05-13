const { app, BrowserWindow, ipcMain, dialog, shell, Menu } = require('electron')
const path = require('path')
const crypto = require('crypto')
const Store = require('electron-store')
const log = require('electron-log')
const axios = require('axios')

log.transports.file.level = 'info'
log.transports.file.maxSize = 5 * 1024 * 1024

process.on('uncaughtException', (error) => {
  log.error('未捕获异常:', error)
})

process.on('unhandledRejection', (reason) => {
  log.error('未处理的Promise拒绝:', reason)
})

const AES_KEY = crypto.createHash('sha256').update('dream_interpreter_2026_guyue').digest()
const AES_IV_LENGTH = 16

function encrypt(text) {
  if (!text) return ''
  const iv = crypto.randomBytes(AES_IV_LENGTH)
  const cipher = crypto.createCipheriv('aes-256-cbc', AES_KEY, iv)
  let encrypted = cipher.update(text, 'utf8', 'hex')
  encrypted += cipher.final('hex')
  return iv.toString('hex') + ':' + encrypted
}

function decrypt(encryptedText) {
  if (!encryptedText || !encryptedText.includes(':')) return encryptedText || ''
  try {
    const parts = encryptedText.split(':')
    const iv = Buffer.from(parts[0], 'hex')
    const encrypted = parts[1]
    const decipher = crypto.createDecipheriv('aes-256-cbc', AES_KEY, iv)
    let decrypted = decipher.update(encrypted, 'hex', 'utf8')
    decrypted += decipher.final('utf8')
    return decrypted
  } catch (e) {
    log.error('解密失败:', e.message)
    return ''
  }
}

function formatUtcDate(date) {
  const y = date.getUTCFullYear()
  const mo = String(date.getUTCMonth() + 1).padStart(2, '0')
  const d = String(date.getUTCDate()).padStart(2, '0')
  const h = String(date.getUTCHours()).padStart(2, '0')
  const mi = String(date.getUTCMinutes()).padStart(2, '0')
  const s = String(date.getUTCSeconds()).padStart(2, '0')
  return `${y}${mo}${d}T${h}${mi}${s}Z`
}

function hmacSha256Bytes(key, data) {
  return crypto.createHmac('sha256', key).update(data).digest()
}

function signV4Request(method, host, path, headers, body, ak, sk, service, region) {
  const algorithm = 'HMAC-SHA256'
  const now = new Date()
  const xDate = formatUtcDate(now)
  const shortDate = xDate.substring(0, 8)

  const bodyStr = typeof body === 'string' ? body : JSON.stringify(body)
  const bodyHash = crypto.createHash('sha256').update(bodyStr).digest('hex')

  headers['Host'] = host
  headers['X-Date'] = xDate
  headers['X-Content-Sha256'] = bodyHash

  const headerKeys = Object.keys(headers).map(k => k.toLowerCase()).sort()
  const canonicalHeaders = headerKeys
    .map(k => {
      const originalKey = Object.keys(headers).find(h => h.toLowerCase() === k)
      return `${k}:${headers[originalKey].toString().trim()}`
    })
    .join('\n') + '\n'
  const signedHeaders = headerKeys.join(';')

  const canonicalRequest = [
    method.toUpperCase(),
    path,
    '',
    canonicalHeaders,
    signedHeaders,
    bodyHash
  ].join('\n')

  const credentialScope = `${shortDate}/${region}/${service}/request`

  const stringToSign = [
    algorithm,
    xDate,
    credentialScope,
    crypto.createHash('sha256').update(canonicalRequest).digest('hex')
  ].join('\n')

  const kDate = hmacSha256Bytes(sk, shortDate)
  const kRegion = hmacSha256Bytes(kDate, region)
  const kService = hmacSha256Bytes(kRegion, service)
  const kSigning = hmacSha256Bytes(kService, 'request')

  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex')

  headers['Authorization'] = `${algorithm} Credential=${ak}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`

  return { headers, xDate }
}

const store = new Store({
  name: 'dream-interpreter-config',
  defaults: {
    apiSettings: {
      provider: 'deepseek',
      apiKey: '',
      baseUrl: 'https://api.deepseek.com/v1',
      model: 'deepseek-v4-flash',
      endpointId: '',
      accessKeyId: '',
      secretAccessKey: ''
    },
    theme: 'dark',
    pinLockEnabled: false,
    pinLockHash: '',
    history: [],
    favorites: [],
    customTags: []
  }
})

log.info('electron-store 文件路径:', store.path)

const MAX_HISTORY = 500
let mainWindow

let tempConfig = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#1A0F2E',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    frame: true,
    titleBarStyle: 'default'
  })

  Menu.setApplicationMenu(null)

  if (process.env.NODE_ENV === 'development' || process.argv.includes('--dev')) {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  log.info('应用启动成功')
}

app.whenReady().then(() => {
  // 打包发布时强制清空所有敏感配置，确保用户首次使用需自行配置
  store.set('apiSettings', {
    provider: 'deepseek',
    apiKey: '',
    baseUrl: 'https://api.deepseek.com/v1',
    model: 'deepseek-v4-flash',
    endpointId: '',
    accessKeyId: '',
    secretAccessKey: ''
  })
  store.set('pinLockHash', '')
  store.set('pinLockEnabled', false)
  log.info('应用启动：已清空所有敏感配置')
  createWindow()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('before-quit', () => {
  tempConfig = null
  if (mainWindow) {
    mainWindow.webContents.session.clearCache()
    mainWindow.webContents.session.clearStorageData({
      storages: ['localstorage', 'sessionstorage']
    })
  }
  log.info('应用退出，已清除内存缓存和临时配置')
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

function hashPin(pin) {
  return crypto.createHash('sha256').update(pin + '_dream_salt').digest('hex')
}

function classifyApiError(error) {
  if (!error) return { type: 'unknown', message: '未知错误' }

  if (error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND' || error.code === 'ETIMEDOUT' || error.code === 'ECONNRESET') {
    return { type: 'network', message: '网络连接失败，请检查网络设置或代理配置' }
  }

  if (error.response) {
    const status = error.response.status
    const errorData = error.response.data || {}
    const msg = errorData.error?.message || error.message

    if (status === 401) {
      return { type: 'auth', message: 'API Key无效或已过期，请检查设置' }
    } else if (status === 403) {
      return { type: 'auth', message: '无权限访问该资源，请检查API Key权限' }
    } else if (status === 400) {
      return { type: 'param', message: `请求参数错误：${msg}` }
    } else if (status === 404) {
      return { type: 'model', message: '模型不存在或不可用，请检查模型名称' }
    } else if (status === 429) {
      return { type: 'rate_limit', message: '请求过于频繁，请稍后再试' }
    } else if (status === 500 || status === 502 || status === 503) {
      return { type: 'network', message: 'API服务暂时不可用，请稍后重试' }
    } else if (status === 402) {
      return { type: 'auth', message: '账户余额不足，请充值后重试' }
    } else {
      return { type: 'unknown', message: `API错误(${status})：${msg}` }
    }
  }

  if (error.message && error.message.includes('timeout')) {
    return { type: 'network', message: '请求超时，请检查网络连接' }
  }

  return { type: 'unknown', message: error.message || '未知错误' }
}

ipcMain.handle('get-store', (event, key) => {
  const value = store.get(key)
  if (key === 'apiSettings' && value) {
    const decrypted = { ...value }
    if (decrypted.apiKey) decrypted.apiKey = decrypt(decrypted.apiKey)
    if (decrypted.secretAccessKey) decrypted.secretAccessKey = decrypt(decrypted.secretAccessKey)
    if (decrypted.accessKeyId) decrypted.accessKeyId = decrypt(decrypted.accessKeyId)
    return decrypted
  }
  return value
})

ipcMain.handle('set-store', (event, key, value) => {
  if (key === 'apiSettings' && value) {
    const encrypted = { ...value }
    if (encrypted.apiKey) encrypted.apiKey = encrypt(encrypted.apiKey)
    if (encrypted.secretAccessKey) encrypted.secretAccessKey = encrypt(encrypted.secretAccessKey)
    if (encrypted.accessKeyId) encrypted.accessKeyId = encrypt(encrypted.accessKeyId)
    store.set(key, encrypted)
  } else {
    store.set(key, value)
  }
  return true
})

ipcMain.handle('get-all-settings', () => {
  const apiSettings = store.get('apiSettings')
  const decrypted = { ...apiSettings }
  if (decrypted.apiKey) decrypted.apiKey = decrypt(decrypted.apiKey)
  if (decrypted.secretAccessKey) decrypted.secretAccessKey = decrypt(decrypted.secretAccessKey)
  if (decrypted.accessKeyId) decrypted.accessKeyId = decrypt(decrypted.accessKeyId)

  return {
    apiSettings: {
      provider: decrypted?.provider || 'deepseek',
      apiKey: decrypted?.apiKey || '',
      baseUrl: decrypted?.baseUrl || 'https://api.deepseek.com/v1',
      model: decrypted?.model || 'deepseek-v4-flash',
      endpointId: decrypted?.endpointId || '',
      accessKeyId: decrypted?.accessKeyId || '',
      secretAccessKey: decrypted?.secretAccessKey || ''
    },
    theme: store.get('theme'),
    pinLockEnabled: store.get('pinLockEnabled'),
    history: store.get('history'),
    favorites: store.get('favorites'),
    customTags: store.get('customTags')
  }
})

ipcMain.handle('save-settings', (event, settings) => {
  if (settings.apiSettings) {
    const encrypted = { ...settings.apiSettings }
    if (encrypted.apiKey) encrypted.apiKey = encrypt(encrypted.apiKey)
    if (encrypted.secretAccessKey) encrypted.secretAccessKey = encrypt(encrypted.secretAccessKey)
    if (encrypted.accessKeyId) encrypted.accessKeyId = encrypt(encrypted.accessKeyId)
    store.set('apiSettings', encrypted)
  }
  if (settings.theme) store.set('theme', settings.theme)
  if (settings.pinLockEnabled !== undefined) store.set('pinLockEnabled', settings.pinLockEnabled)
  if (settings.pinLockHash) store.set('pinLockHash', settings.pinLockHash)
  if (settings.pinLock === null || settings.pinLock === false) {
    store.set('pinLockHash', '')
    store.set('pinLockEnabled', false)
  }
  if (settings.history) store.set('history', settings.history)
  return true
})

ipcMain.handle('check-pin', (event, pin) => {
  const storedHash = store.get('pinLockHash')
  if (!storedHash) return false
  return hashPin(pin) === storedHash
})

ipcMain.handle('set-pin', (event, pin) => {
  store.set('pinLockHash', hashPin(pin))
  store.set('pinLockEnabled', true)
  return true
})

ipcMain.handle('is-pin-enabled', () => {
  const enabled = store.get('pinLockEnabled')
  const hash = store.get('pinLockHash')
  return !!(enabled && hash)
})

async function executeApiCall(params, retryCount = 0) {
  const { provider, baseUrl, apiKey, model, messages, temperature, maxTokens, accessKeyId, secretAccessKey, endpointId } = params

  if (!apiKey && !(accessKeyId && secretAccessKey)) {
    throw new Error('请先在设置中配置API Key 或 AK/SK')
  }

  let requestConfig = {}

  if (provider === 'deepseek') {
    requestConfig = {
      baseURL: baseUrl || 'https://api.deepseek.com/v1',
      url: '/chat/completions',
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      data: {
        model: model || 'deepseek-v4-flash',
        messages,
        temperature: temperature ?? 0.8,
        max_tokens: maxTokens ?? 2000
      },
      timeout: 60000
    }
  } else if (provider === 'qwen') {
    requestConfig = {
      baseURL: baseUrl || 'https://dashscope.aliyuncs.com/compatible-mode/v1',
      url: '/chat/completions',
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      data: {
        model: model || 'qwen3-max',
        messages,
        temperature: temperature ?? 0.8,
        max_tokens: maxTokens ?? 2000
      },
      timeout: 60000
    }
  } else if (provider === 'silicon') {
    requestConfig = {
      baseURL: baseUrl || 'https://api.siliconflow.cn/v1',
      url: '/chat/completions',
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      data: {
        model: model || 'deepseek-ai/DeepSeek-V3',
        messages,
        temperature: temperature ?? 0.8,
        max_tokens: maxTokens ?? 2000
      },
      timeout: 60000
    }
  } else if (provider === 'doubao') {
    const actualModel = endpointId || model || 'doubao-1.5-pro-256k'
    const doubaoBase = baseUrl || 'https://ark.cn-beijing.volces.com/api/v3'
    const doubaoPath = '/api/v3/chat/completions'
    const doubaoHost = 'ark.cn-beijing.volces.com'
    const requestBody = {
      model: actualModel,
      messages,
      temperature: temperature ?? 0.8,
      max_tokens: maxTokens ?? 2000
    }
    const bodyStr = JSON.stringify(requestBody)

    if (accessKeyId && secretAccessKey) {
      const signHeaders = {
        'Content-Type': 'application/json'
      }
      signV4Request('POST', doubaoHost, doubaoPath, signHeaders, bodyStr, accessKeyId, secretAccessKey, 'ark', 'cn-beijing')

      requestConfig = {
        url: `https://${doubaoHost}${doubaoPath}`,
        method: 'post',
        headers: signHeaders,
        data: bodyStr,
        timeout: 60000
      }
    } else {
      requestConfig = {
        baseURL: doubaoBase,
        url: '/chat/completions',
        method: 'post',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        data: requestBody,
        timeout: 60000
      }
    }
  } else {
    throw new Error(`不支持的API提供商: ${provider}`)
  }

  try {
    const response = await axios(requestConfig)
    log.info('API响应状态:', response.status)
    log.info('API响应数据:', JSON.stringify(response.data).substring(0, 1000))

    let content = null
    const data = response.data

    if (data.choices && Array.isArray(data.choices) && data.choices.length > 0) {
      const choice = data.choices[0]
      if (choice.message && choice.message.content) {
        content = choice.message.content
      } else if (choice.delta && choice.delta.content) {
        content = choice.delta.content
      } else if (choice.text) {
        content = choice.text
      }
    }

    if (!content && data.content) {
      content = data.content
    }

    if (!content && typeof data === 'string') {
      content = data
    }

    if (!content) {
      log.error('API返回数据无法解析，完整数据:', JSON.stringify(response.data).substring(0, 2000))
      throw new Error('API返回数据格式异常：未找到回复内容，请检查模型名称和API地址是否正确')
    }

    return content
  } catch (error) {
    if (error.message && error.message.includes('API返回数据格式异常')) {
      throw error
    }

    const classified = classifyApiError(error)

    if (provider === 'doubao' && classified.type === 'auth' && retryCount < 2 && accessKeyId && secretAccessKey) {
      log.info(`豆包签名可能过期，第${retryCount + 1}次重新生成签名并重试`)
      return executeApiCall(params, retryCount + 1)
    }

    throw new Error(classified.message)
  }
}

ipcMain.handle('call-api', async (event, params) => {
  return executeApiCall(params)
})

ipcMain.handle('add-history', (event, item) => {
  log.info('[add-history] 被调用')
  const oldHistory = store.get('history') || []
  log.info('[add-history] 写入前 history 数量:', oldHistory.length)
  const newItem = {
    id: Date.now(),
    ...item,
    createdAt: new Date().toISOString()
  }
  // 创建全新数组，避免引用相同导致 store 认为无变化而不写入
  const newHistory = [newItem, ...oldHistory]
  const finalHistory = newHistory.length > MAX_HISTORY ? newHistory.slice(0, MAX_HISTORY) : newHistory
  store.set('history', finalHistory)
  // 验证写入成功
  const readBack = store.get('history') || []
  log.info('[add-history] 写入后 store.get history 数量:', readBack.length)
  if (readBack.length === 0 && finalHistory.length > 0) {
    log.error('[add-history] 严重错误: store.set 写入后 store.get 读不到数据！')
  }
  return readBack
})

ipcMain.handle('delete-history', (event, id) => {
  const history = store.get('history') || []
  const filtered = history.filter(item => item.id !== id)
  store.set('history', filtered)
  return filtered
})

ipcMain.handle('clear-history', () => {
  store.set('history', [])
  return []
})

ipcMain.handle('toggle-favorite', (event, dreamKey) => {
  const favorites = store.get('favorites') || []
  const index = favorites.indexOf(dreamKey)
  if (index > -1) {
    favorites.splice(index, 1)
  } else {
    favorites.push(dreamKey)
  }
  store.set('favorites', favorites)
  return favorites
})

ipcMain.handle('get-custom-tags', () => {
  return store.get('customTags') || []
})

ipcMain.handle('save-custom-tags', (event, tags) => {
  store.set('customTags', tags)
  return true
})

ipcMain.handle('show-save-dialog', async (event, options) => {
  const result = await dialog.showSaveDialog(mainWindow, options)
  return result
})

ipcMain.handle('save-temp-config', (event, settings) => {
  tempConfig = JSON.parse(JSON.stringify(settings))
  if (tempConfig.apiSettings) {
    const s = tempConfig.apiSettings
    if (s.apiKey) s.apiKey = encrypt(s.apiKey)
    if (s.secretAccessKey) s.secretAccessKey = encrypt(s.secretAccessKey)
    if (s.accessKeyId) s.accessKeyId = encrypt(s.accessKeyId)
  }
  return true
})

ipcMain.handle('get-temp-config', () => {
  if (!tempConfig) return null
  const result = JSON.parse(JSON.stringify(tempConfig))
  if (result.apiSettings) {
    const s = result.apiSettings
    if (s.apiKey) s.apiKey = decrypt(s.apiKey)
    if (s.secretAccessKey) s.secretAccessKey = decrypt(s.secretAccessKey)
    if (s.accessKeyId) s.accessKeyId = decrypt(s.accessKeyId)
  }
  return result
})

ipcMain.handle('clear-temp-config', () => {
  tempConfig = null
  return true
})

ipcMain.handle('open-external', (event, url) => {
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error('不允许的协议')
    }
    shell.openExternal(url)
  } catch (e) {
    log.error('open-external URL校验失败:', e.message)
  }
})

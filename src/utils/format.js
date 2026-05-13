/**
 * 共享格式化工具函数
 */

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return ''
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function formatDateShort(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return ''
  return date.toLocaleString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function formatDateOnly(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return ''
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}

export function formatTimeOnly(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return ''
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`
}

export function getModeLabel(mode) {
  const labels = {
    freudian: '🧠 弗洛伊德',
    jungian: '🏛️ 荣格',
    mystical: '🔮 玄学'
  }
  return labels[mode] || mode
}

export function getModeClass(mode) {
  const classes = {
    freudian: 'bg-blue-900/50 text-blue-300',
    jungian: 'bg-indigo-900/50 text-indigo-300',
    mystical: 'bg-purple-900/50 text-purple-300'
  }
  return classes[mode] || 'bg-purple-900/50 text-purple-300'
}

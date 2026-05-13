import { presetDreamTags } from '../data/dreams'

export { presetDreamTags }

const CUSTOM_TAGS_KEY = 'dreamCustomTags'

let customTagsCache = null

async function loadCustomTagsFromStore() {
  if (window.electronAPI?.getCustomTags) {
    try {
      const result = await window.electronAPI.getCustomTags()
      customTagsCache = Array.isArray(result) ? result : []
    } catch {
      customTagsCache = []
    }
    return
  }
  try {
    const stored = localStorage.getItem(CUSTOM_TAGS_KEY)
    customTagsCache = stored ? JSON.parse(stored) : []
  } catch {
    customTagsCache = []
  }
}

async function saveCustomTagsToStore(tags) {
  customTagsCache = tags
  if (window.electronAPI?.saveCustomTags) {
    await window.electronAPI.saveCustomTags(tags)
    return
  }
  try {
    localStorage.setItem(CUSTOM_TAGS_KEY, JSON.stringify(tags))
  } catch (e) {
    console.error('保存自定义标签失败:', e)
  }
}

export async function initCustomTags() {
  await loadCustomTagsFromStore()
}

export function getCustomTags() {
  if (customTagsCache === null) {
    try {
      const stored = localStorage.getItem(CUSTOM_TAGS_KEY)
      customTagsCache = stored ? JSON.parse(stored) : []
    } catch {
      customTagsCache = []
    }
  }
  return [...customTagsCache]
}

export async function addCustomTag(tag) {
  if (!tag || !tag.name) return null
  const tags = [...getCustomTags()]
  const newTag = {
    id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: tag.name.trim(),
    icon: tag.icon || '🏷️',
    color: tag.color || '#6b7280',
    category: tag.category || '自定义',
    isCustom: true
  }
  tags.push(newTag)
  await saveCustomTagsToStore(tags)
  return newTag
}

export async function deleteCustomTag(tagId) {
  const tags = [...getCustomTags()]
  const filtered = tags.filter(t => t.id !== tagId)
  await saveCustomTagsToStore(filtered)
}

export function getAllTags() {
  return [...presetDreamTags, ...getCustomTags()]
}

export function getTagsByCategory(category) {
  return getAllTags().filter(t => t.category === category)
}

export function getTagColor(tagId) {
  const tag = getAllTags().find(t => t.id === tagId)
  return tag?.color || '#6b7280'
}

export function getTagInfo(tagId) {
  return getAllTags().find(t => t.id === tagId) || null
}

export function updateDreamTags(dreams, dreamId, tags) {
  return dreams.map(d => {
    if (d.id === dreamId) {
      return { ...d, tags }
    }
    return d
  })
}

export function filterDreamsByTags(dreams, tagIds, matchType = 'any') {
  if (!tagIds || tagIds.length === 0) return dreams

  const tagArray = Array.isArray(tagIds) ? tagIds : [tagIds]

  return dreams.filter(dream => {
    const dreamTags = dream.tags || []

    if (matchType === 'all') {
      return tagArray.every(tagId => dreamTags.includes(tagId))
    } else {
      return tagArray.some(tagId => dreamTags.includes(tagId))
    }
  })
}

export function getTagStatistics(dreams) {
  const stats = {}

  dreams.forEach(dream => {
    const tags = dream.tags || []
    tags.forEach(tagId => {
      stats[tagId] = (stats[tagId] || 0) + 1
    })
  })

  return Object.entries(stats)
    .map(([tagId, count]) => {
      const tag = getTagInfo(tagId)
      return {
        tagId,
        count,
        name: tag?.name || tagId,
        icon: tag?.icon || '🏷️',
        color: tag?.color || '#6b7280',
        category: tag?.category || '未分类'
      }
    })
    .sort((a, b) => b.count - a.count)
}

export function searchTags(query) {
  if (!query) return getAllTags()

  const lowerQuery = query.toLowerCase().trim()
  return getAllTags().filter(tag =>
    (tag.name && tag.name.toLowerCase().includes(lowerQuery)) ||
    (tag.id && tag.id.toLowerCase().includes(lowerQuery))
  )
}

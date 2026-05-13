/**
 * 历史趋势分析工具
 * 分析用户梦境的时间趋势、情绪变化、类型分布
 */

/**
 * 计算梦境频率趋势
 * @param {Array} dreams - 梦境列表
 * @param {string} period - 统计周期: 'week', 'month', 'year'
 * @returns {Array} 频率数据
 */
export function calculateDreamFrequency(dreams, period = 'week') {
  if (!dreams || dreams.length === 0) return []
  
  const now = new Date()
  let startDate, groupFormat, groupKey
  
  switch (period) {
    case 'week':
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      groupFormat = (date) => {
        const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
        return days[date.getDay()]
      }
      groupKey = (date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDay()}`
      break
    case 'month':
      startDate = new Date(now.getFullYear(), now.getMonth(), 1)
      groupFormat = (date) => `${date.getMonth() + 1}月${date.getDate()}日`
      groupKey = (date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
      break
    case 'year':
      startDate = new Date(now.getFullYear(), 0, 1)
      groupFormat = (date) => `${date.getMonth() + 1}月`
      groupKey = (date) => `${date.getFullYear()}-${date.getMonth()}`
      break
  }
  
  // 初始化时间段
  const periods = {}
  const currentDate = new Date(startDate)
  while (currentDate <= now) {
    const key = groupKey(currentDate)
    periods[key] = {
      label: groupFormat(currentDate),
      count: 0,
      date: new Date(currentDate)
    }
    
    // 移动到下一个时间段
    switch (period) {
      case 'week':
        currentDate.setDate(currentDate.getDate() + 1)
        break
      case 'month':
        currentDate.setDate(currentDate.getDate() + 1)
        break
      case 'year':
        currentDate.setMonth(currentDate.getMonth() + 1)
        break
    }
  }
  
  // 统计梦境数量
  dreams.forEach(dream => {
    const dreamDate = new Date(dream.createdAt)
    if (dreamDate >= startDate) {
      const key = groupKey(dreamDate)
      if (periods[key]) {
        periods[key].count++
      }
    }
  })
  
  return Object.values(periods)
}

/**
 * 计算情绪趋势
 * @param {Array} dreams - 梦境列表
 * @param {string} period - 统计周期
 * @returns {Array} 情绪趋势数据
 */
export function calculateEmotionTrend(dreams, period = 'week') {
  if (!dreams || dreams.length === 0) return []
  
  const frequencyData = calculateDreamFrequency(dreams, period)
  
  // 情绪映射
  const emotionValues = {
    happy: 5,
    excited: 4.5,
    peaceful: 4,
    confused: 3,
    anxious: 2,
    fearful: 1.5,
    sad: 1,
    angry: 0.5
  }
  
  // 按时间段统计平均情绪
  const emotionTrend = frequencyData.map(p => {
    const periodDreams = dreams.filter(d => {
      const dDate = new Date(d.createdAt)
      return dDate.toDateString() === p.date.toDateString()
    })
    
    if (periodDreams.length === 0) {
      return { ...p, avgEmotion: null, emotionLabel: '无数据' }
    }
    
    // 计算平均情绪值
    let totalEmotion = 0
    let countWithEmotion = 0
    const emotionCounts = {}
    
    periodDreams.forEach(d => {
      if (d.emotion && emotionValues[d.emotion] !== undefined) {
        totalEmotion += emotionValues[d.emotion]
        countWithEmotion++
        emotionCounts[d.emotion] = (emotionCounts[d.emotion] || 0) + 1
      }
    })
    
    const avgEmotion = countWithEmotion > 0 ? totalEmotion / countWithEmotion : null
    
    // 找出主要情绪
    const mainEmotion = Object.entries(emotionCounts)
      .sort((a, b) => b[1] - a[1])[0]
    
    const emotionLabels = {
      happy: '😊',
      excited: '🤩',
      peaceful: '😌',
      confused: '😕',
      anxious: '😰',
      fearful: '😨',
      sad: '😢',
      angry: '😠'
    }
    
    return {
      ...p,
      avgEmotion,
      emotionLabel: mainEmotion ? `${emotionLabels[mainEmotion[0]]} ${mainEmotion[0]}` : '未知'
    }
  })
  
  return emotionTrend
}

/**
 * 计算梦境类型分布
 * @param {Array} dreams - 梦境列表
 * @returns {Object} 类型分布统计
 */
export function calculateTypeDistribution(dreams) {
  if (!dreams || dreams.length === 0) return {}
  
  // 定义梦境类型关键词
  const typeKeywords = {
    '飞行': ['飞', '飞行', '翱翔', '腾空', '漂浮', '升天'],
    '追逐': ['追', '逃跑', '追逐', '逃跑', '追赶'],
    '坠落': ['坠落', '跌落', '掉下', '摔下', '落下'],
    '考试': ['考试', '测验', '答题', '交卷', '考场'],
    '死亡': ['死亡', '死去', '去世', '葬礼', '坟墓'],
    '亲人': ['父母', '父亲', '母亲', '家人', '亲戚', '兄弟姐妹'],
    '动物': ['狗', '猫', '鸟', '鱼', '蛇', '马', '蝴蝶', '动物'],
    '水': ['水', '游泳', '溺水', '河流', '海洋', '湖泊', '大海'],
    '房屋': ['房屋', '房子', '家', '房间', '建筑', '大厦'],
    '工作': ['工作', '上班', '办公室', '同事', '老板', '会议']
  }
  
  const typeCount = {}
  
  dreams.forEach(dream => {
    const text = dream.dream.toLowerCase()
    let found = false
    
    for (const [type, keywords] of Object.entries(typeKeywords)) {
      for (const keyword of keywords) {
        if (text.includes(keyword.toLowerCase())) {
          typeCount[type] = (typeCount[type] || 0) + 1
          found = true
          break
        }
      }
      if (found) break
    }
    
    if (!found) {
      typeCount['其他'] = (typeCount['其他'] || 0) + 1
    }
  })
  
  // 计算百分比
  const total = dreams.length
  return Object.entries(typeCount)
    .map(([type, count]) => ({
      type,
      count,
      percentage: ((count / total) * 100).toFixed(1)
    }))
    .sort((a, b) => b.count - a.count)
}

/**
 * 计算关键词趋势
 * @param {Array} dreams - 梦境列表
 * @param {number} topN - 返回前N个关键词
 * @returns {Array} 关键词统计数据
 */
export function calculateKeywordTrend(dreams, topN = 10) {
  if (!dreams || dreams.length === 0) return []
  
  const keywordCount = {}
  
  dreams.forEach(dream => {
    if (dream.keywords && Array.isArray(dream.keywords)) {
      dream.keywords.forEach(keyword => {
        keywordCount[keyword] = (keywordCount[keyword] || 0) + 1
      })
    }
  })
  
  return Object.entries(keywordCount)
    .map(([keyword, count]) => ({ keyword, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, topN)
}

/**
 * 生成趋势分析摘要
 * @param {Array} dreams - 梦境列表
 * @returns {Object} 分析摘要
 */
export function generateTrendSummary(dreams) {
  if (!dreams || dreams.length === 0) {
    return {
      totalDreams: 0,
      avgPerWeek: 0,
      dominantEmotion: null,
      dominantType: null,
      topKeywords: [],
      insights: []
    }
  }
  
  const frequencyWeek = calculateDreamFrequency(dreams, 'week')
  const totalDreams = dreams.length
  const avgPerWeek = (totalDreams / Math.max(frequencyWeek.length, 1)).toFixed(1)
  
  // 主导情绪
  const emotionCount = {}
  dreams.forEach(d => {
    if (d.emotion) {
      emotionCount[d.emotion] = (emotionCount[d.emotion] || 0) + 1
    }
  })
  const dominantEmotion = Object.entries(emotionCount)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || null
  
  // 主导类型
  const typeDist = calculateTypeDistribution(dreams)
  const dominantType = typeDist[0]?.type || null
  
  // 热门关键词
  const topKeywords = calculateKeywordTrend(dreams, 5)
  
  // 生成洞察
  const insights = []
  
  if (dominantEmotion) {
    const emotionLabels = {
      happy: '你近期的梦境情绪偏积极正面',
      excited: '你充满活力和热情',
      peaceful: '内心状态比较平静安稳',
      anxious: '可能存在一些压力或焦虑',
      fearful: '注意是否有恐惧或担忧',
      sad: '可能需要关注情绪健康',
      angry: '注意情绪管理和压力释放',
      confused: '可能面临一些困惑或选择'
    }
    insights.push(emotionLabels[dominantEmotion] || '情绪状态有变化')
  }
  
  if (dominantType) {
    insights.push(`最常见的梦境类型是「${dominantType}」，这可能反映了你近期的生活状态`)
  }
  
  if (topKeywords.length > 0) {
    insights.push(`反复出现的关键词：${topKeywords.map(k => k.keyword).join('、')}`)
  }
  
  return {
    totalDreams,
    avgPerWeek,
    dominantEmotion,
    dominantType,
    topKeywords,
    insights,
    frequencyWeek,
    emotionTrend: calculateEmotionTrend(dreams, 'week'),
    typeDistribution: typeDist.slice(0, 10)
  }
}

/**
 * 生成趋势图表数据（用于SVG渲染）
 * @param {Array} data - 趋势数据
 * @param {string} type - 图表类型: 'line', 'bar', 'area'
 * @returns {Object} SVG渲染所需数据
 */
export function generateChartData(data, type = 'line') {
  if (!data || data.length === 0) return null
  
  const values = data.map(d => d.count || d.avgEmotion || 0).filter(v => v !== null)
  if (values.length === 0) return null
  
  const max = Math.max(...values)
  const min = Math.min(...values, 0)
  const range = max - min || 1
  
  const width = 600
  const height = 200
  const padding = 40
  const chartWidth = width - padding * 2
  const chartHeight = height - padding * 2
  
  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1 || 1)) * chartWidth
    const value = d.count || d.avgEmotion || 0
    const y = padding + chartHeight - ((value - min) / range) * chartHeight
    return { x, y, value, label: d.label }
  })
  
  // 生成路径
  let pathD = ''
  points.forEach((p, i) => {
    if (i === 0) {
      pathD += `M ${p.x} ${p.y}`
    } else {
      // 平滑曲线
      const prev = points[i - 1]
      const cpx = (prev.x + p.x) / 2
      pathD += ` Q ${cpx} ${prev.y} ${p.x} ${p.y}`
    }
  })
  
  // 生成填充区域
  let areaD = pathD + ` L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z`
  
  return {
    points,
    pathD,
    areaD,
    width,
    height,
    max,
    min,
    labels: data.map(d => d.label)
  }
}

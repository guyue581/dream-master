/**
 * 情绪追踪系统 - 基于Plutchik情绪轮模型
 * 增强梦境的情绪分析、追踪和可视化
 */

// Plutchik情绪轮核心情绪定义
export const coreEmotions = [
  { 
    id: 'joy', 
    name: '喜悦', 
    icon: '😊', 
    color: '#FFD93D',
    intensity: 1,
    keywords: ['开心', '快乐', '高兴', '愉快', '欢乐', '幸福', '满足', '喜悦', '甜蜜', '温馨', '舒适', '放松']
  },
  { 
    id: 'trust', 
    name: '信任', 
    icon: '🤝', 
    color: '#6BCB77',
    intensity: 1,
    keywords: ['信任', '安心', '安全', '放心', '依赖', '依靠', '踏实', '稳定', '可靠']
  },
  { 
    id: 'fear', 
    name: '恐惧', 
    icon: '😨', 
    color: '#9B59B6',
    intensity: 1,
    keywords: ['害怕', '恐惧', '恐怖', '惊吓', '惊恐', '畏惧', '胆怯', '紧张', '不安', '担忧', '担心', '焦虑']
  },
  { 
    id: 'surprise', 
    name: '惊讶', 
    icon: '😲', 
    color: '#74B9FF',
    intensity: 1,
    keywords: ['惊讶', '吃惊', '意外', '震惊', '诧异', '惊奇', '突然', '突兀', '始料未及']
  },
  { 
    id: 'sadness', 
    name: '悲伤', 
    icon: '😢', 
    color: '#5DADE2',
    intensity: 1,
    keywords: ['悲伤', '难过', '伤心', '痛苦', '失落', '沮丧', '绝望', '哀伤', '哭泣', '流泪', '忧郁']
  },
  { 
    id: 'disgust', 
    name: '厌恶', 
    icon: '🤢', 
    color: '#58D68D',
    intensity: 1,
    keywords: ['厌恶', '恶心', '讨厌', '反感', '憎恶', '嫌弃', '鄙视', '不屑', '排斥']
  },
  { 
    id: 'anger', 
    name: '愤怒', 
    icon: '😠', 
    color: '#E74C3C',
    intensity: 1,
    keywords: ['愤怒', '生气', '恼怒', '发火', '恼火', '气愤', '暴躁', '狂怒', '怨气', '怨恨', '愤恨']
  },
  { 
    id: 'anticipation', 
    name: '期待', 
    icon: '🤔', 
    color: '#F39C12',
    intensity: 1,
    keywords: ['期待', '盼望', '渴望', '希望', '憧憬', '向往', '期望', '兴奋', '激动']
  }
];

// 情绪强度级别
export const emotionIntensities = [
  { level: 1, name: '轻微', modifier: 0.3 },
  { level: 2, name: '适中', modifier: 0.6 },
  { level: 3, name: '强烈', modifier: 0.9 }
];

// 混合情绪定义
export const mixedEmotions = [
  { id: 'serenity', name: '宁静', components: ['joy', 'trust'], color: '#A8E6CF' },
  { id: 'gratitude', name: '感激', components: ['joy', 'trust'], color: '#FFB6C1' },
  { id: 'submission', name: '服从', components: ['fear', 'trust'], color: '#B8D4E3' },
  { id: 'contempt', name: '轻蔑', components: ['anger', 'disgust'], color: '#DDA0DD' },
  { id: 'awe', name: '敬畏', components: ['fear', 'surprise'], color: '#C9B1FF' },
  { id: 'disapproval', name: '不悦', components: ['sadness', 'disgust'], color: '#B0C4DE' },
  { id: 'aggression', name: '攻击性', components: ['anger', 'anticipation'], color: '#FF6B6B' },
  { id: 'optimism', name: '乐观', components: ['joy', 'anticipation'], color: '#FFE66D' },
  { id: 'despair', name: '绝望', components: ['sadness', 'fear'], color: '#778899' },
  { id: 'remorse', name: '悔恨', components: ['sadness', 'disgust'], color: '#8B8B83' },
  { id: 'envy', name: '羡慕', components: ['sadness', 'anger'], color: '#DEB887' },
  { id: 'rejection', name: '排斥', components: ['fear', 'anger'], color: '#D87093' },
  { id: 'curiosity', name: '好奇', components: ['surprise', 'anticipation'], color: '#40E0D0' },
  { id: 'delight', name: '欣喜', components: ['joy', 'surprise'], color: '#FF69B4' },
  { id: 'loneliness', name: '孤独', components: ['sadness', 'fear'], color: '#6A5ACD' }
];

/**
 * 从文本中分析情绪
 * @param {string} text - 输入文本
 * @returns {Object} - 包含检测到的情绪及其强度
 */
export function analyzeEmotions(text) {
  if (!text) return { primary: null, secondary: null, intensity: 1, mixed: [] };
  
  const lowerText = text.toLowerCase();
  const emotionScores = {};
  
  // 计算每种核心情绪的匹配分数
  coreEmotions.forEach(emotion => {
    let score = 0;
    emotion.keywords.forEach(keyword => {
      const regex = new RegExp(keyword, 'gi');
      const matches = lowerText.match(regex);
      if (matches) {
        score += matches.length * emotion.intensity;
      }
    });
    emotionScores[emotion.id] = score;
  });
  
  // 找出最高分的情绪
  let sortedEmotions = Object.entries(emotionScores)
    .filter(([_, score]) => score > 0)
    .sort((a, b) => b[1] - a[1]);
  
  if (sortedEmotions.length === 0) {
    return { primary: null, secondary: null, intensity: 1, mixed: [] };
  }
  
  const primaryId = sortedEmotions[0][0];
  const primaryEmotion = coreEmotions.find(e => e.id === primaryId);
  const primaryScore = sortedEmotions[0][1];
  
  // 确定情绪强度（基于关键词出现次数）
  let intensity = 1;
  if (primaryScore >= 5) intensity = 3;
  else if (primaryScore >= 3) intensity = 2;
  
  // 检查次要情绪
  let secondaryEmotion = null;
  const secondaryScore = sortedEmotions.length > 1 ? sortedEmotions[1][1] : 0;
  
  // 如果次要情绪分数接近主要情绪，可能存在混合情绪
  if (secondaryScore > 0 && secondaryScore / primaryScore > 0.5) {
    const secondaryId = sortedEmotions[1][0];
    secondaryEmotion = coreEmotions.find(e => e.id === secondaryId);
    
    // 检查混合情绪
    const mixedEmotion = mixedEmotions.find(m => 
      m.components.includes(primaryId) && m.components.includes(secondaryId)
    );
    
    if (mixedEmotion) {
      return {
        primary: primaryEmotion,
        secondary: secondaryEmotion,
        mixed: [mixedEmotion],
        intensity,
        allScores: emotionScores
      };
    }
  }
  
  // 检查其他可能的混合情绪
  const possibleMixed = mixedEmotions.filter(m => 
    m.components.includes(primaryId)
  ).slice(0, 2);
  
  return {
    primary: primaryEmotion,
    secondary: secondaryEmotion,
    intensity,
    mixed: possibleMixed,
    allScores: emotionScores
  };
}

/**
 * 生成情绪轮数据
 * @param {Array} dreams - 梦境历史记录
 * @param {number} days - 统计天数范围
 * @returns {Object} - 情绪统计数据
 */
export function generateEmotionWheelData(dreams, days = 30) {
  const now = new Date();
  const cutoffDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
  
  // 筛选时间范围内的梦境
  const recentDreams = dreams.filter(d => new Date(d.createdAt) >= cutoffDate);
  
  const emotionCounts = {};
  coreEmotions.forEach(e => emotionCounts[e.id] = 0);
  
  // 统计每种情绪出现次数
  recentDreams.forEach(dream => {
    const emotion = analyzeEmotions(dream.dream);
    if (emotion.primary) {
      emotionCounts[emotion.primary.id]++;
    }
  });
  
  // 转换为饼图数据
  const total = Object.values(emotionCounts).reduce((a, b) => a + b, 0);
  
  const emotionData = coreEmotions.map(emotion => ({
    ...emotion,
    count: emotionCounts[emotion.id],
    percentage: total > 0 ? Math.round((emotionCounts[emotion.id] / total) * 100) : 0
  }));
  
  return {
    emotions: emotionData,
    total,
    dominantEmotion: emotionData.sort((a, b) => b.count - a.count)[0],
    mixedEmotions: getMostCommonMixedEmotions(recentDreams)
  };
}

/**
 * 获取最常见的混合情绪
 */
function getMostCommonMixedEmotions(dreams) {
  const mixedCounts = {};
  
  dreams.forEach(dream => {
    const emotion = analyzeEmotions(dream.dream);
    if (emotion.mixed && emotion.mixed.length > 0) {
      emotion.mixed.forEach(m => {
        mixedCounts[m.id] = (mixedCounts[m.id] || 0) + 1;
      });
    }
  });
  
  return Object.entries(mixedCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, count]) => {
      const mixed = mixedEmotions.find(m => m.id === id);
      return { ...mixed, count };
    });
}

/**
 * 生成情绪时间趋势数据
 * @param {Array} dreams - 梦境历史记录
 * @param {number} weeks - 统计周数
 * @returns {Array} - 每周情绪趋势
 */
export function generateEmotionTrend(dreams, weeks = 4) {
  const trend = [];
  
  for (let i = weeks - 1; i >= 0; i--) {
    const weekEnd = new Date();
    weekEnd.setDate(weekEnd.getDate() - i * 7);
    const weekStart = new Date(weekEnd.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const weekDreams = dreams.filter(d => {
      const dreamDate = new Date(d.createdAt);
      return dreamDate >= weekStart && dreamDate < weekEnd;
    });
    
    const emotionCounts = {};
    coreEmotions.forEach(e => emotionCounts[e.id] = 0);
    
    weekDreams.forEach(dream => {
      const emotion = analyzeEmotions(dream.dream);
      if (emotion.primary) {
        emotionCounts[emotion.primary.id]++;
      }
    });
    
    trend.push({
      week: `第${weeks - i}周`,
      startDate: weekStart.toLocaleDateString('zh-CN'),
      endDate: weekEnd.toLocaleDateString('zh-CN'),
      dreams: weekDreams.length,
      emotions: emotionCounts,
      dominant: getDominantEmotion(emotionCounts)
    });
  }
  
  return trend;
}

/**
 * 获取主导情绪
 */
function getDominantEmotion(emotionCounts) {
  const entries = Object.entries(emotionCounts).filter(([_, count]) => count > 0);
  if (entries.length === 0) return null;
  
  entries.sort((a, b) => b[1] - a[1]);
  return coreEmotions.find(e => e.id === entries[0][0]);
}

/**
 * 情绪健康建议
 * @param {Object} emotionData - 情绪数据
 * @returns {Array} - 建议列表
 */
export function getEmotionHealthAdvice(emotionData) {
  const advices = [];
  
  if (!emotionData.dominantEmotion) {
    advices.push({
      icon: '📊',
      title: '记录更多梦境',
      content: '记录更多梦境可以帮助您更好地了解自己的情绪模式和潜意识状态。'
    });
    return advices;
  }
  
  const dominant = emotionData.dominantEmotion;
  
  switch (dominant.id) {
    case 'fear':
      advices.push({
        icon: '🧘',
        title: '缓解恐惧',
        content: '您的梦境中恐惧情绪出现较多，建议尝试深呼吸、正念冥想等放松技巧。',
        actions: ['睡前放松练习', '写感恩日记', '心理咨询']
      });
      break;
    case 'sadness':
      advices.push({
        icon: '💚',
        title: '情绪疏导',
        content: '悲伤情绪可能与生活中的失落或未解决的情感有关，建议与信任的人倾诉。',
        actions: ['情绪表达', '寻求支持', '专业咨询']
      });
      break;
    case 'anger':
      advices.push({
        icon: '🔥',
        title: '愤怒管理',
        content: '愤怒可能源于压力积累，建议通过运动、写日记等方式合理宣泄情绪。',
        actions: ['适度运动', '情绪日志', '放松训练']
      });
      break;
    case 'joy':
      advices.push({
        icon: '✨',
        title: '保持积极',
        content: '您的情绪状态整体积极，继续保持良好的生活习惯和社交活动。',
        actions: ['分享快乐', '培养兴趣', '持续记录']
      });
      break;
    default:
      advices.push({
        icon: '🔍',
        title: '持续关注',
        content: '建议持续记录梦境，观察情绪模式的变化和规律。',
        actions: ['规律记录', '定期回顾', '关注变化']
      });
  }
  
  // 如果有混合情绪，添加额外建议
  if (emotionData.mixedEmotions && emotionData.mixedEmotions.length > 0) {
    const topMixed = emotionData.mixedEmotions[0];
    advices.push({
      icon: topMixed.icon || '💭',
      title: `${topMixed.name}情绪关注`,
      content: `您经常出现"${topMixed.name}"这种复杂情绪，这可能反映生活中的某些深层需求或挑战。`,
      actions: ['自我反思', '记录触发因素', '寻求平衡']
    });
  }
  
  return advices;
}

/**
 * 情绪对比分析
 * @param {Array} dreams - 梦境历史记录
 * @param {string} type - 对比类型: 'week' | 'month'
 * @returns {Object} - 对比数据
 */
export function compareEmotionPeriods(dreams, type = 'week') {
  const periodDays = type === 'week' ? 7 : 30;
  
  const currentPeriodEnd = new Date();
  const currentPeriodStart = new Date(currentPeriodEnd.getTime() - periodDays * 24 * 60 * 60 * 1000);
  const previousPeriodStart = new Date(currentPeriodStart.getTime() - periodDays * 24 * 60 * 60 * 1000);
  
  const currentDreams = dreams.filter(d => {
    const date = new Date(d.createdAt);
    return date >= currentPeriodStart && date <= currentPeriodEnd;
  });
  
  const previousDreams = dreams.filter(d => {
    const date = new Date(d.createdAt);
    return date >= previousPeriodStart && date < currentPeriodStart;
  });
  
  const currentEmotions = generateEmotionWheelData(currentDreams);
  const previousEmotions = generateEmotionWheelData(previousDreams);
  
  // 计算变化
  const changes = coreEmotions.map(emotion => {
    const current = currentEmotions.emotions.find(e => e.id === emotion.id);
    const previous = previousEmotions.emotions.find(e => e.id === emotion.id);
    
    return {
      ...emotion,
      currentCount: current?.count || 0,
      previousCount: previous?.count || 0,
      change: (current?.count || 0) - (previous?.count || 0),
      changePercent: previous?.count > 0 
        ? Math.round(((current?.count || 0) - previous.count) / previous.count * 100)
        : current?.count > 0 ? 100 : 0
    };
  });
  
  return {
    current: currentEmotions,
    previous: previousEmotions,
    changes: changes.sort((a, b) => Math.abs(b.change) - Math.abs(a.change)),
    summary: getPeriodComparisonSummary(changes, currentDreams.length, previousDreams.length)
  };
}

function getPeriodComparisonSummary(changes, currentCount, previousCount) {
  const increasing = changes.filter(c => c.change > 0);
  const decreasing = changes.filter(c => c.change < 0);
  
  let trend = 'stable';
  let message = '情绪状态保持稳定';
  
  if (currentCount > previousCount * 1.2) {
    trend = 'improving';
    message = '您记录梦境更频繁了，这有助于自我探索和情绪管理';
  } else if (currentCount < previousCount * 0.8) {
    trend = 'declining';
    message = '梦境记录减少，建议保持规律记录习惯';
  } else if (increasing.length > 2) {
    trend = 'diverse';
    message = '情绪体验更加丰富多样';
  } else if (decreasing.length > 2) {
    trend = 'stabilizing';
    message = '情绪状态趋于稳定平和';
  }
  
  return { trend, message };
}

// 导出所有情绪工具函数
export default {
  coreEmotions,
  emotionIntensities,
  mixedEmotions,
  analyzeEmotions,
  generateEmotionWheelData,
  generateEmotionTrend,
  getEmotionHealthAdvice,
  compareEmotionPeriods
};

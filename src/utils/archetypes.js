/**
 * 荣格原型检测系统
 * 识别梦境中的荣格原型：英雄、母亲、死亡 rebirth、影子、智慧老人等
 */

// 荣格原型定义
export const jungianArchetypes = {
  hero: {
    name: '英雄',
    icon: '⚔️',
    keywords: ['战斗', '战争', '打斗', '对抗', '敌人', '怪兽', '龙', '胜利', '征服', '挑战', '冒险', '征程', '骑士', '勇士', '搏斗', '射箭', '刀剑', '拳击'],
    description: '代表勇气、正义、成长和自我超越',
    analysis: '英雄原型象征着你内心的成长欲望和克服困难的勇气。这个梦境表明你正在面对人生中的重要挑战。',
    shadowManifestation: '英雄的敌人往往是自己阴影面的投射'
  },
  mother: {
    name: '母亲',
    icon: '🌺',
    keywords: ['母亲', '妈妈', '孕育', '花园', '大地', '森林', '怀抱', '温暖', '滋养', '照顾', '护理', '孕妇', '分娩', '诞生', '子宫', '羊水', '哺乳'],
    description: '代表滋养、关怀、孕育和庇护',
    analysis: '母亲原型象征着安全感、滋养和情感的归属。这个梦境反映了你对情感支持的需求。',
    shadowManifestation: '吞噬性的母亲象征过度的保护和依赖'
  },
  deathRebirth: {
    name: '死亡与重生',
    icon: '🔄',
    keywords: ['死亡', '死去', '葬礼', '坟墓', '棺材', '蝴蝶', '凤凰', '涅槃', '复活', '重生', '蜕变', '转化', '变形', '轮回', '转世', '复活', '苏醒', '破茧'],
    description: '代表结束、转变、蜕变和新生',
    analysis: '死亡-重生原型是最深刻的转变象征。这个梦境表明你正在经历重大的内在转变。',
    shadowManifestation: '对死亡的恐惧往往是害怕改变的体现'
  },
  shadow: {
    name: '阴影',
    icon: '👤',
    keywords: ['影子', '黑暗', '暗处', '背面', '隐藏', '秘密', '跟踪', '追逐', '逃跑', '躲藏', '蒙面', '面具', '伪装', '变形', '怪物', '恶魔', '鬼魂'],
    description: '代表被压抑的自我、黑暗面和潜意识',
    analysis: '阴影原型代表你性格中被否认或被压抑的部分。这个梦境邀请你正视内心的黑暗面。',
    shadowManifestation: '阴影通常以可怕或令人不安的形象出现'
  },
  wiseOldMan: {
    name: '智慧老人',
    icon: '🧙',
    keywords: ['老人', '智者', '导师', '神仙', '道士', '僧人', '祭司', '先知', '圣人', '师傅', '长老', '祖辈', '神父', '教诲', '指点', '传授', '智慧', '启示'],
    description: '代表智慧、指引、知识和精神导师',
    analysis: '智慧老人原型象征着内在的指引力量。这个梦境表明你正在获得重要的洞察和智慧。',
    shadowManifestation: '骗智者代表被误导或缺乏自信'
  },
  anima: {
    name: '阿尼玛（女性意象）',
    icon: '👸',
    keywords: ['女人', '女性', '美女', '公主', '女神', '仙女', '天使', '梦中情人', '新娘', '妻子', '情人', '诱惑', '美丽', '魅力', '优雅', '温柔'],
    description: '代表男性潜意识中的女性特质',
    analysis: '阿尼玛是男性内在的女性形象。这个梦境反映了你对女性特质的认知和情感需求。',
    shadowManifestation: '危险的女性象征被压抑的情感和欲望'
  },
  animus: {
    name: '阿尼姆斯（男性意象）',
    icon: '🤴',
    keywords: ['男人', '男性', '美男', '王子', '国王', '英雄', '骑士', '梦中情人', '新郎', '丈夫', '情人', '力量', '帅气', '阳刚', '勇敢', '领导'],
    description: '代表女性潜意识中的男性特质',
    analysis: '阿尼姆斯是女性内在的男性形象。这个梦境反映了你对男性特质的认知和整合需求。',
    shadowManifestation: '威胁性男性象征内在的攻击性和权力欲'
  },
  persona: {
    name: '人格面具',
    icon: '🎭',
    keywords: ['面具', '伪装', '扮演', '表演', '舞台', '观众', '角色', '职场', '社交', '应酬', '假笑', '迎合', '隐藏'],
    description: '代表社会角色和外在形象',
    analysis: '人格面具是你在社会中的角色和形象。这个梦境反映了你对自我呈现的思考。',
    shadowManifestation: '面具掉落象征身份危机或真实自我的暴露'
  },
  self: {
    name: '自性',
    icon: '☯️',
    keywords: ['圆满', '完整', '合一', '和解', '融合', '统一', '平衡', '和谐', '金光', '光环', '神圣', '超脱', '顿悟', '觉醒', '觉悟', '开悟', '天人合一'],
    description: '代表完整、和谐与精神统一',
    analysis: '自性是荣格理论中最核心的原型，代表个性和精神的完整整合。这是精神成长的最高目标。',
    shadowManifestation: '自性的显现往往伴随神圣或超自然的体验'
  },
  trickster: {
    name: '捣蛋鬼',
    icon: '🃏',
    keywords: ['恶作剧', '欺骗', '谎言', '调皮', '捣蛋', '玩笑', '小丑', '魔术师', '骗子', '小偷', '狡猾', '诡计', '迷惑', '混乱', '无政府'],
    description: '代表混乱、创造力和反叛',
    analysis: '捣蛋鬼原型象征着打破常规和颠覆秩序。这个梦境反映了你内心对自由的渴望。',
    shadowManifestation: '过度的捣蛋可能导致伤害和混乱'
  }
}

/**
 * 检测梦境中的荣格原型
 * @param {string} dreamText - 梦境描述文本
 * @returns {Array} 检测到的原型列表
 */
export function detectArchetypes(dreamText) {
  if (!dreamText) return []
  
  const text = dreamText.toLowerCase()
  const detectedArchetypes = []
  
  // 遍历所有原型，检测关键词匹配
  for (const [key, archetype] of Object.entries(jungianArchetypes)) {
    let matchCount = 0
    const matchedKeywords = []
    
    for (const keyword of archetype.keywords) {
      if (text.includes(keyword.toLowerCase())) {
        matchCount++
        matchedKeywords.push(keyword)
      }
    }
    
    // 如果匹配度超过阈值，认为检测到该原型
    if (matchCount > 0) {
      const confidence = Math.min(matchCount / archetype.keywords.length * 3, 1)
      detectedArchetypes.push({
        ...archetype,
        key,
        confidence: confidence,
        matchCount,
        matchedKeywords: matchedKeywords.slice(0, 5), // 最多显示5个匹配关键词
        importance: matchCount >= 2 ? 'high' : (matchCount === 1 ? 'medium' : 'low')
      })
    }
  }
  
  // 按匹配度和重要性排序
  detectedArchetypes.sort((a, b) => {
    if (a.importance !== b.importance) {
      const order = { high: 0, medium: 1, low: 2 }
      return order[a.importance] - order[b.importance]
    }
    return b.confidence - a.confidence
  })
  
  return detectedArchetypes
}

/**
 * 获取主要原型
 * @param {Array} archetypes - 检测到的原型列表
 * @returns {Object|null} 最重要的原型
 */
export function getPrimaryArchetype(archetypes) {
  if (!archetypes || archetypes.length === 0) return null
  return archetypes.find(a => a.importance === 'high') || archetypes[0]
}

/**
 * 生成原型分析报告
 * @param {string} dreamText - 梦境描述
 * @param {Array} archetypes - 检测到的原型
 * @returns {string} 原型分析报告
 */
export function generateArchetypeAnalysis(dreamText, archetypes) {
  if (!archetypes || archetypes.length === 0) {
    return '未检测到明显的荣格原型特征。您的梦境可能更多呈现日常生活的反映。'
  }
  
  let report = '## 荣格原型分析\n\n'
  
  report += '### 🔮 检测到的原型\n\n'
  
  for (const archetype of archetypes.slice(0, 3)) {
    report += `#### ${archetype.icon} ${archetype.name}\n`
    report += `- 匹配度：${(archetype.confidence * 100).toFixed(0)}%\n`
    report += `- 重要性：${archetype.importance === 'high' ? '⭐ 高' : (archetype.importance === 'medium' ? '中' : '低')}\n`
    if (archetype.matchedKeywords.length > 0) {
      report += `- 关键词：${archetype.matchedKeywords.join('、')}\n`
    }
    report += `- 象征意义：${archetype.description}\n`
    report += `- 分析解读：${archetype.analysis}\n`
    report += `- 阴影表现：${archetype.shadowManifestation}\n\n`
  }
  
  // 整体解读
  const primary = getPrimaryArchetype(archetypes)
  if (primary) {
    report += `### 🎯 核心原型解读\n\n`
    report += `你的梦境中最突出的是 **${primary.name}** 原型。\n\n`
    report += `${primary.analysis}\n\n`
    
    report += `### 💭 成长建议\n\n`
    
    // 根据原型给出建议
    const suggestions = {
      hero: '建议你在日常生活中寻找挑战自我的机会，勇敢面对困难。',
      mother: '建议关注自己的情感需求，同时保持适度的情感独立。',
      deathRebirth: '这是一个转变期的信号，建议拥抱变化，相信自己能够获得新生。',
      shadow: '建议尝试接纳自己的不完美，正视内心被压抑的情感。',
      wiseOldMan: '建议多倾听内心的声音，你内在的智慧正在指引你找到答案。',
      anima: '建议关注自己情感的一面，培养创造力和直觉能力。',
      animus: '建议发展自己的决断力和行动力，增强自信和主动性。',
      persona: '建议在保持社会角色的同时，也要给自己留出真实表达的空间。',
      self: '继续你的精神成长之路，这是一个整合与和谐的过程。',
      trickster: '建议用幽默和创意的方式看待生活中的困境，但要注意把握分寸。'
    }
    
    report += suggestions[primary.key] || '建议你继续关注自己的梦境，深入探索潜意识的世界。'
  }
  
  return report
}

/**
 * 梦境词云生成器
 * 根据梦境历史生成可视化词云
 */

// 中文停用词列表
const stopWords = new Set([
  '的', '了', '是', '在', '我', '有', '和', '就', '不', '人', '都', '一', '一个',
  '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看', '好',
  '自己', '这', '那', '什么', '怎么', '为什么', '这个', '那个', '然后', '但是',
  '因为', '所以', '如果', '虽然', '还是', '或者', '而且', '只是', '已经', '可以',
  '他', '她', '它', '他们', '她们', '它们', '我们', '你们', '大家', '这里', '那里',
  '这样', '那样', '怎么', '非常', '特别', '真', '真的', '好像', '感觉', '觉得',
  '可能', '应该', '需要', '想要', '开始', '继续', '结束', '时候', '之后', '之前',
  '之间', '里面', '外面', '旁边', '下面', '上面', '下面', '前面', '后面', '左边',
  '右边', '今天', '明天', '昨天', '晚上', '早上', '中午', '刚才', '现在', '刚才',
  '一下', '一点', '一些', '一样', '一起', '一直', '一定', '一点', '一直', '这次',
  '那次', '那些', '这些', '每次', '还有', '还有', '也是', '又是', '都是', '又是',
  '只有', '只要', '终于', '突然', '渐渐', '慢慢', '竟然', '居然', '忽然', '当时',
  '当时', '后来', '最后', '首先', '然后', '接着', '最后', '终于', '终于', '总之',
  '不过', '可是', '但是', '然而', '反而', '倒是', '原来', '果然', '当然', '竟然',
  '还', '再', '又', '也', '都', '只', '就是', '而且', '并且', '或者', '还是',
  '做', '把', '被', '让', '给', '对', '向', '往', '从', '到', '过', '比', '跟'
]);

// 梦境相关高频词权重映射
const dreamKeywordWeights = {
  // 场景类
  '森林': 3, '大海': 3, '天空': 3, '高山': 3, '河流': 2,
  '城市': 2, '村庄': 2, '街道': 2, '房屋': 2, '房间': 2, '学校': 2,
  '办公室': 2, '医院': 2, '商场': 2, '餐厅': 2, '寺庙': 3, '教堂': 3,
  '墓地': 3, '沙漠': 2, '草原': 2, '海边': 3, '湖边': 2, '山上': 2,
  '桥': 2, '路': 2, '门': 2, '窗': 2, '楼梯': 2, '电梯': 2,
  
  // 人物类
  '父母': 3, '父亲': 3, '母亲': 3, '朋友': 2, '同学': 2, '同事': 2,
  '老师': 2, '医生': 2, '老板': 2, '亲人': 3, '爱人': 3, '孩子': 2,
  '陌生人': 2, '去世': 3, '死亡': 3, '鬼': 3, '怪物': 3,
  
  // 动作类
  '飞翔': 4, '飞行': 4, '奔跑': 2, '追逐': 3, '逃跑': 3, '坠落': 4,
  '跌落': 3, '游泳': 2, '跳舞': 2, '唱歌': 2, '哭泣': 3, '尖叫': 3,
  '拥抱': 2, '握手': 2, '亲吻': 2, '打架': 2, '争吵': 2,
  
  // 情绪类
  '恐惧': 4, '害怕': 4, '高兴': 3, '开心': 3, '悲伤': 3, '难过': 3,
  '愤怒': 3, '生气': 3, '惊讶': 3, '担心': 2, '焦虑': 3,
  
  // 物体类
  '蛇': 4, '狗': 2, '猫': 2, '鸟': 2, '鱼': 2, '马': 2,
  '龙': 4, '老虎': 3, '狮子': 3, '猪': 2, '蜘蛛': 3,
  '汽车': 2, '飞机': 2, '火车': 2, '船': 2, '自行车': 2,
  '钱': 3, '金银': 3, '钻石': 3, '珠宝': 3, '宝藏': 4,
  
  // 自然现象
  '火': 3, '水': 3, '风': 2, '雨': 2, '雪': 2, '雷': 3, '电': 2,
  '太阳': 2, '月亮': 3, '星星': 3, '彩虹': 3,
  
  // 抽象概念
  '梦': 5, '醒来': 3, '睡眠': 2, '清醒': 2, '模糊': 2, '清晰': 2,
  '重复': 3, '循环': 2
};

/**
 * 提取梦境文本中的关键词
 * @param {string} text - 梦境文本
 * @returns {Array} - 关键词及其权重
 */
export function extractKeywords(text) {
  if (!text) return [];
  
  // 简单分词（基于常见模式）
  const words = [];
  const patterns = [
    /[\u4e00-\u9fa5]{2,5}/g,  // 2-5个中文字符
  ];
  
  patterns.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) {
      matches.forEach(word => {
        if (!stopWords.has(word) && word.length >= 2) {
          words.push(word);
        }
      });
    }
  });
  
  // 统计词频
  const wordCount = {};
  words.forEach(word => {
    wordCount[word] = (wordCount[word] || 0) + 1;
  });
  
  // 计算权重并排序
  const keywordsWithWeight = Object.entries(wordCount)
    .map(([word, count]) => {
      const dreamWeight = dreamKeywordWeights[word] || 1;
      const weight = count * dreamWeight;
      return { word, count, weight };
    })
    .filter(item => item.count >= 1)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 50); // 取前50个
  
  return keywordsWithWeight;
}

/**
 * 从多个梦境中提取关键词
 * @param {Array} dreams - 梦境列表
 * @param {number} days - 统计天数范围（默认全部）
 * @returns {Array} - 关键词统计
 */
export function extractKeywordsFromDreams(dreams, days = null) {
  let targetDreams = dreams;
  
  if (days) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    targetDreams = dreams.filter(d => new Date(d.createdAt) >= cutoffDate);
  }
  
  const allText = targetDreams
    .map(d => d.dream || '')
    .filter(t => t)
    .join(' ');
  
  return extractKeywords(allText);
}

/**
 * 生成词云数据（用于可视化）
 * @param {Array} keywords - 关键词列表
 * @param {number} maxSize - 最大字号
 * @param {number} minSize - 最小字号
 * @returns {Array} - 词云数据
 */
export function generateWordCloudData(keywords, maxSize = 48, minSize = 14) {
  if (!keywords || keywords.length === 0) return [];
  
  const maxWeight = Math.max(...keywords.map(k => k.weight));
  const minWeight = Math.min(...keywords.map(k => k.weight));
  const weightRange = maxWeight - minWeight || 1;
  
  // 颜色方案
  const colors = [
    '#FFD93D', '#6BCB77', '#4ECDC4', '#FF6B6B', '#9B59B6',
    '#3498DB', '#E74C3C', '#F39C12', '#1ABC9C', '#E91E63',
    '#00BCD4', '#8BC34A', '#FF9800', '#795548', '#607D8B'
  ];
  
  return keywords.map((item, index) => {
    const normalizedWeight = (item.weight - minWeight) / weightRange;
    const fontSize = minSize + (maxSize - minSize) * normalizedWeight;
    const color = colors[index % colors.length];
    
    return {
      text: item.word,
      value: item.count,
      weight: item.weight,
      fontSize,
      color,
      normalizedWeight
    };
  });
}

/**
 * 生成SVG词云
 * @param {Array} wordCloudData - 词云数据
 * @param {number} width - 画布宽度
 * @param {number} height - 画布高度
 * @returns {string} - SVG字符串
 */
export function generateSVGWordCloud(wordCloudData, width = 600, height = 400) {
  if (!wordCloudData || wordCloudData.length === 0) {
    return '<svg></svg>';
  }
  
  const padding = 20;
  const positions = [];
  
  // 螺旋布局算法
  function spiralLayout(item, index) {
    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.min(width, height) / 2 - padding;
    
    // 计算合适的位置（螺旋填充）
    const angle = index * 0.5;
    const radius = Math.min(index * 8, maxRadius);
    const x = centerX + radius * Math.cos(angle) - item.fontSize;
    const y = centerY + radius * Math.sin(angle);
    
    // 确保在边界内
    return {
      x: Math.max(padding, Math.min(width - padding - item.fontSize * item.text.length, x)),
      y: Math.max(padding + item.fontSize, Math.min(height - padding, y))
    };
  }
  
  // 生成词云元素
  const elements = wordCloudData.map((item, index) => {
    const pos = spiralLayout(item, index);
    
    // 透明度基于权重
    const opacity = 0.5 + (item.normalizedWeight || 0.5) * 0.5;
    
    return `
      <text 
        x="${pos.x}" 
        y="${pos.y}" 
        font-size="${item.fontSize}px" 
        fill="${item.color}" 
        opacity="${opacity}"
        style="cursor: pointer;"
        data-word="${item.text}"
        data-count="${item.value}"
      >
        ${item.text}
      </text>
    `;
  }).join('');
  
  return `
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 ${width} ${height}"
      style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 12px;"
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      ${elements}
    </svg>
  `;
}

/**
 * 生成Canvas词云（HTML5 Canvas版本）
 * @param {Array} wordCloudData - 词云数据
 * @param {HTMLCanvasElement} canvas - 画布元素
 * @returns {void}
 */
export function renderCanvasWordCloud(wordCloudData, canvas) {
  if (!canvas || !wordCloudData || wordCloudData.length === 0) return;
  
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  
  // 清除画布
  ctx.clearRect(0, 0, width, height);
  
  // 绘制背景
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#1a1a2e');
  gradient.addColorStop(1, '#16213e');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  const centerX = width / 2;
  const centerY = height / 2;
  const padding = 30;
  
  // 螺旋布局
  wordCloudData.forEach((item, index) => {
    const angle = index * 0.5;
    const radius = Math.min(index * 6, Math.min(width, height) / 2 - padding);
    
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    
    const opacity = 0.5 + (item.normalizedWeight || 0.5) * 0.5;
    
    ctx.font = `${item.fontSize}px "Microsoft YaHei", "SimHei", sans-serif`;
    ctx.fillStyle = item.color;
    ctx.globalAlpha = opacity;
    ctx.fillText(item.text, x, y);
  });
  
  ctx.globalAlpha = 1;
}

/**
 * 生成月度词云对比数据
 * @param {Array} dreams - 梦境列表
 * @param {number} months - 月份数
 * @returns {Array} - 每月词云数据
 */
export function generateMonthlyWordClouds(dreams, months = 3) {
  const result = [];
  const now = new Date();
  
  for (let i = months - 1; i >= 0; i--) {
    const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
    
    const monthDreams = dreams.filter(d => {
      const date = new Date(d.createdAt);
      return date >= monthStart && date <= monthEnd;
    });
    
    const keywords = extractKeywordsFromDreams(monthDreams);
    const wordCloudData = generateWordCloudData(keywords);
    
    result.push({
      month: `${monthStart.getMonth() + 1}月`,
      year: monthStart.getFullYear(),
      dreamCount: monthDreams.length,
      keywords,
      wordCloudData
    });
  }
  
  return result;
}

/**
 * 关键词关联分析
 * @param {Array} dreams - 梦境列表
 * @param {string} focusKeyword - 关注的核心关键词
 * @returns {Array} - 关联关键词
 */
export function analyzeKeywordAssociations(dreams, focusKeyword) {
  if (!focusKeyword) return [];
  
  const relatedDreams = dreams.filter(d => 
    (d.dream || '').includes(focusKeyword)
  );
  
  const allKeywords = [];
  relatedDreams.forEach(dream => {
    const keywords = extractKeywords(dream.dream);
    keywords.forEach(k => {
      if (k.word !== focusKeyword) {
        allKeywords.push(k);
      }
    });
  });
  
  // 合并统计
  const keywordMap = {};
  allKeywords.forEach(k => {
    if (keywordMap[k.word]) {
      keywordMap[k.word].weight += k.weight;
      keywordMap[k.word].count += k.count;
    } else {
      keywordMap[k.word] = { ...k };
    }
  });
  
  return Object.values(keywordMap)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 20);
}

/**
 * 获取热门梦境关键词排行
 * @param {Array} dreams - 梦境列表
 * @param {number} limit - 返回数量
 * @returns {Array} - 热门关键词
 */
export function getHotDreamKeywords(dreams, limit = 10) {
  const allKeywords = extractKeywordsFromDreams(dreams);
  
  return allKeywords
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
    .map((item, index) => ({
      rank: index + 1,
      ...item
    }));
}

/**
 * 导出词云为图片
 * @param {HTMLCanvasElement} canvas - 画布元素
 * @returns {Promise<string>} - Base64图片数据
 */
export function exportWordCloudAsImage(canvas) {
  return new Promise((resolve) => {
    if (!canvas) {
      resolve(null);
      return;
    }
    
    const dataUrl = canvas.toDataURL('image/png');
    resolve(dataUrl);
  });
}

// 默认导出
export default {
  extractKeywords,
  extractKeywordsFromDreams,
  generateWordCloudData,
  generateSVGWordCloud,
  renderCanvasWordCloud,
  generateMonthlyWordClouds,
  analyzeKeywordAssociations,
  getHotDreamKeywords,
  exportWordCloudAsImage
};

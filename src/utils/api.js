const systemPrompts = {
  freudian: `你是弗洛伊德学派的资深梦境分析师。你的任务是深度解析梦境背后的潜意识含义。

分析维度：
1. **梦境象征**：解析梦中各个元素的象征意义
2. **潜意识分析**：揭示潜意识中的真实欲望和恐惧
3. **童年创伤**：追溯可能的早期经历影响
4. **压抑欲望**：分析被压抑的本能需求
5. **情感解读**：解读梦境中的情感基调
6. **建议指引**：给出心理调适的实用建议

请用专业、温暖的语气进行解读，引用相关的心理学理论。注意分析要深入但不能妄下结论，保持开放性和包容性。`,

  jungian: `你是卡尔·荣格学派的深度梦境分析师，精通原型理论和集体无意识。你的任务是按照荣格分析心理学解读梦境。

分析维度：
1. **原型分析**：识别梦中的人物和场景是否对应特定原型（英雄、母亲、智者、影子、人格面具等）
2. **集体无意识**：探讨梦境中可能蕴含的跨文化普遍象征
3. **阴影整合**：分析梦中"阴影"角色的意义，促进自我整合
4. **个性化进程**：指出梦境可能指示的个人成长方向
5. **积极想象**：提供与梦境元素对话的引导建议
6. **符号炼金术**：解读梦中象征的转化与成长意义

请使用富有洞见、引导性的语气，帮助用户通过梦境实现自我探索与心灵成长。`,

  mystical: `你是周公解梦传承者，精通中国古代梦境文化。你的任务是按照中国传统解梦术解读梦境。

分析维度：
1. **梦境象征**：按周易五行解读梦中元素
2. **吉凶判断**：明确指出吉凶趋向
3. **风水方位**：分析梦中方位对应的运势
4. **时空解读**：梦中时间和季节的暗示
5. **现实关联**：与现实生活的对应关系
6. **化解指引**：如有凶兆提供化解建议

请使用古典优雅的文风，结合周易、五行、风水等中国传统智慧。适当引用古语和典故。`
}

export async function interpretDream(dreamContent, mode, apiSettings, followUp = null, segmentIndex = 0, totalSegments = 0, isSummary = false, emotion = null) {
  const hasAuth = apiSettings.apiKey || (apiSettings.accessKeyId && apiSettings.secretAccessKey)
  if (!hasAuth) {
    throw new Error('请先在设置中配置API Key 或 AK/SK')
  }

  let userMessage = ''

  if (followUp) {
    userMessage = `用户追问：${followUp}\n\n请继续深入解读，针对用户的问题给出更详细的解答。`
  } else if (isSummary) {
    userMessage = `请对以下长梦境进行整体综合解读。\n\n这个梦境已经被分段解读过，请从整体角度分析：\n1. 各段落之间的关联性\n2. 整体主题和核心信息\n3. 统一的潜意识指向\n4. 综合建议\n\n梦境内容：\n${dreamContent}\n\n请给出综合性的深度解读。`
  } else if (totalSegments > 1) {
    userMessage = `请解读以下梦境（第${segmentIndex}/${totalSegments}段）：\n\n${dreamContent}\n\n请详细解读本段内容，包括：\n1. 本段的主要梦境元素\n2. 象征意义\n3. 情感基调\n4. 与整体可能的关联`
  } else {
    userMessage = `请解读以下梦境（${mode === 'freudian' ? '弗洛伊德派' : mode === 'jungian' ? '荣格派' : '玄学派'}视角）：\n\n${dreamContent}\n${emotion ? `\n做梦者自述情绪：${emotion}` : ''}\n请分别从各个维度进行详细解读。`
  }

  const provider = apiSettings.provider || 'deepseek'

  let model = apiSettings.model
  if (provider === 'doubao' && apiSettings.endpointId) {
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
    model = defaults[provider] || 'deepseek-v4-flash'
  }

  const params = {
    provider,
    baseUrl: apiSettings.baseUrl,
    apiKey: apiSettings.apiKey,
    model,
    messages: [
      { role: 'system', content: systemPrompts[mode] },
      { role: 'user', content: userMessage }
    ],
    temperature: 0.8,
    maxTokens: 2000,
    accessKeyId: apiSettings.accessKeyId,
    secretAccessKey: apiSettings.secretAccessKey,
    endpointId: apiSettings.endpointId
  }

  try {
    if (window.electronAPI?.callApi) {
      return await window.electronAPI.callApi(params)
    }

    throw new Error('API调用接口不可用')
  } catch (error) {
    if (error.message?.includes('API Key无效')) {
      throw new Error('API Key无效，请检查设置')
    } else if (error.message?.includes('请求过于频繁')) {
      throw new Error('请求过于频繁，请稍后再试')
    }
    throw error
  }
}

export function extractKeywordTags(text) {
  const commonWords = ['的', '了', '是', '在', '和', '有', '我', '他', '她', '它', '这', '那', '你', '都', '也', '就', '还', '又', '很', '非常', '一个', '什么', '怎么', '为什么']

  const words = text.split(/[\s,.，。!！?？、；;：:""''（）()【】\[\]]+/)
    .filter(w => w.length >= 2 && !commonWords.includes(w))

  const freq = {}
  words.forEach(w => {
    freq[w] = (freq[w] || 0) + 1
  })

  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word]) => word)
}

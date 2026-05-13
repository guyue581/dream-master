/**
 * 明星梦境案例
 * 名人/小说里的经典梦境解读
 * 包含：弗洛伊德案例、名人自述、小说梦境等
 */

// 弗洛伊德经典案例
export const freudianCases = [
  {
    id: 'freud_1',
    category: '弗洛伊德案例',
    title: '杜拉的梦',
    icon: '📚',
    description: '这是弗洛伊德在《梦的解析》中详细分析的第一个完整案例。',
    dreamer: '杜拉（化名）',
    background: '一名18岁的女孩，因神经症症状前来就诊。',
    dream: '我梦见自己坐在一把扶手椅上，父亲坐在旁边。炉火旁有一个柜子，我走过去把抽屉打开，说里面没有东西了。父亲说：里面没有火吗？然后我把火灭了，把灰烬摊开，然后走出去。',
    analysis: '弗洛伊德通过分析这个梦，揭示了杜拉对父亲复杂的情感——既爱又恨。柜子和抽屉象征着女性生殖器，火象征着男性性欲。整个梦反映了杜拉对性的恐惧和压抑。',
    significance: '这是精神分析史上第一个被完整分析的梦境，标志着现代梦心理学研究的开端。',
    source: '《梦的解析》第三章'
  },
  {
    id: 'freud_2',
    category: '弗洛伊德案例',
    title: '梦见绿帽子',
    icon: '🎩',
    description: '一个关于嫉妒和报复的梦境。',
    dreamer: '一位年轻医生',
    background: '这位医生刚刚结婚，发现妻子对他有些不忠。',
    dream: '他梦见妻子戴着一顶漂亮的绿色帽子，他很满意地笑了。',
    analysis: '"绿帽子"在中国文化中象征妻子出轨。梦中的满足感反映了潜意识中的报复心理——他通过让妻子"戴上"耻辱来惩罚她。绿色在梦中还象征着嫉妒和新鲜事物。',
    significance: '这个梦说明了梦境如何将社会禁忌转化为可接受的形式，让做梦者体验到清醒时无法实现的欲望。',
    source: '《梦的解析》相关研究'
  },
  {
    id: 'freud_3',
    category: '弗洛伊德案例',
    title: '父爱的替代',
    icon: '👨',
    description: '一个关于父爱缺失和代偿的梦境。',
    dreamer: '一位中年男士',
    background: '他的父亲在他童年时早逝，他一直渴望父亲的认可。',
    dream: '他梦见自己在与父亲下棋，但棋盘上的棋子都变成了他的童年照片。父亲抬头看他，眼神充满慈爱。',
    analysis: '这个梦通过"下棋"这个父亲生前常与他进行的活动来象征父子连接。照片象征着被定格的童年记忆，父亲的眼神弥补了他现实中缺失的父爱。',
    significance: '这个梦展示了梦如何帮助我们处理未解决的情感缺失，尤其是童年创伤。',
    source: '临床案例研究'
  }
]

// 名人梦境自述
export const celebrityDreams = [
  {
    id: 'cel_1',
    category: '名人自述',
    title: '爱因斯坦的电梯梦',
    icon: '🧠',
    description: '爱因斯坦曾描述过一个关于相对论的灵感来源梦。',
    dreamer: '阿尔伯特·爱因斯坦',
    background: '这个梦据说是爱因斯坦形成相对论思想的灵感来源之一。',
    dream: '他梦见自己骑在一束光线上飞行，在这个速度下，他看到空间和时间发生了奇异的变化。',
    analysis: '虽然爱因斯坦本人否认这直接导致相对论的发现，但这个梦确实反映了他对光速和时间关系的深层思考。梦中身体体验到的"速度感"可能帮助他在清醒时构建了抽象的物理概念。',
    significance: '这提示我们，梦境有时能够突破理性思维的局限，帮助人们获得创造性的洞见。',
    source: '《爱因斯坦：他的生活与宇宙》'
  },
  {
    id: 'cel_2',
    category: '名人自述',
    title: '特斯拉的鸽梦',
    icon: '🕊️',
    description: '尼古拉·特斯拉声称，一个梦境中的鸽子彻底改变了他的发明。',
    dreamer: '尼古拉·特斯拉',
    background: '特斯拉是著名的发明家，拥有许多改变世界的发明。',
    dream: '他在梦中看到一只全身白色羽毛、翅膀镶着金边的鸽子。这只鸽子的眼睛发出强烈的光芒，当特斯拉醒来时，整个世界似乎都亮了起来。',
    analysis: '鸽子象征和平与光明，也代表精神的指引。这道金光可能象征了某种灵感或创造力的爆发。特斯拉后来发明的交流电系统，其标志性的光芒与梦中的"金光"有着惊人的相似。',
    significance: '这个梦成为了特斯拉创造力的神话象征，说明潜意识如何在梦中呈现创造性的解决方案。',
    source: '特斯拉自传《我的发明》'
  },
  {
    id: 'cel_3',
    category: '名人自述',
    title: '弗莱明的青霉梦',
    icon: '🔬',
    description: '亚历山大·弗莱明声称青霉素的发现与梦境有关。',
    dreamer: '亚历山大·弗莱明',
    background: '1928年，弗莱明在研究流感时发现了青霉素。',
    dream: '据传弗莱明在度假前没有清洗培养皿就离开了实验室。回来后他发现一个培养皿被霉菌污染了，但周围的细菌都死了。他在梦中再次看到了这个场景。',
    analysis: '虽然弗莱明本人后来否认这是梦，但这个故事仍然广为流传。它说明了一个重要的科学发现往往需要"幸运的观察"——而这种观察可能在清醒时不够明显，需要潜意识的帮助来整合。',
    significance: '这个案例成为科学研究中"顿悟"现象的经典案例，说明创造性发现有时需要潜意识的参与。',
    source: '科学史研究'
  },
  {
    id: 'cel_4',
    category: '名人自述',
    title: '史蒂芬·金的噩梦',
    icon: '👻',
    description: '恐怖小说大师史蒂芬·金的许多灵感来自噩梦。',
    dreamer: '史蒂芬·金',
    background: '史蒂芬·金是著名的恐怖小说作家。',
    dream: '他梦见一个穿白色衣服的女人从窗户飘进来，他拉起被子想盖住脸，但发现被子下面是一张骷髅的脸。',
    analysis: '这个梦后来成为他短篇小说《睡美人》的灵感。梦中的恐怖元素——女性、窗户、骷髅——都是经典的恐怖意象，反映了人类对死亡和未知的最深层恐惧。',
    significance: '对作家来说，噩梦不仅是恐惧的对象，也是创作的源泉。通过将噩梦转化为故事，他们获得了对恐惧的掌控感。',
    source: '《写作这回事》史蒂芬·金'
  },
  {
    id: 'cel_5',
    category: '名人自述',
    title: '莫扎特的音乐梦',
    icon: '🎵',
    description: '音乐天才莫扎特声称他的许多作品来自梦中。',
    dreamer: '沃尔夫冈·莫扎特',
    background: '莫扎特是历史上最伟大的音乐家之一。',
    dream: '莫扎特声称，他能够在梦中听到完整的交响乐作品，醒来后只需要记录下来。',
    analysis: '虽然这个说法可能有夸大成分，但它说明了音乐作为一种高度抽象的艺术形式，与潜意识的联系尤为紧密。音乐不需要具象的符号，直接触动情感，这正是梦的工作方式。',
    significance: '音乐家的梦境研究显示，音乐可能是一种"原始语言"，直接连接潜意识的情感世界。',
    source: '音乐心理学研究'
  }
]

// 文学/小说中的经典梦境
export const literaryDreams = [
  {
    id: 'lit_1',
    category: '文学经典',
    title: '红楼梦 - 宝玉梦游太虚',
    icon: '📜',
    description: '《红楼梦》第五回中贾宝玉梦游太虚幻境，是全书的关键情节。',
    dreamer: '贾宝玉',
    background: '宝玉在秦可卿的卧室中午睡时进入梦境。',
    dream: '在警幻仙姑的引导下，宝玉游历了太虚幻境，看到了金陵十二钗的判词，还与仙女发生了亲密关系。',
    analysis: '这个梦境是曹雪芹为全书埋下的伏笔。警幻仙姑代表智慧的引导者，她用"温柔乡"来警告宝玉不要沉溺于儿女情长。判词则预示了各位女子的命运，体现了中国古典文学中"梦兆"的手法。',
    significance: '这是中国文学史上最著名的预兆性梦境，将梦境的神秘性与叙事的结构性完美结合。',
    source: '曹雪芹《红楼梦》第五回'
  },
  {
    id: 'lit_2',
    category: '文学经典',
    title: '哈姆雷特的梦境',
    icon: '🎭',
    description: '莎士比亚让哈姆雷特讨论梦与死亡的关系。',
    dreamer: '哈姆雷特（丹麦王子）',
    background: '在父王被谋杀的阴影下，哈姆雷特陷入了对生死的哲学思考。',
    dream: 'To be, or not to be, that is the question... For in that sleep of death what dreams may come...',
    analysis: '这段独白探讨了死亡作为终极梦境的可能性。莎士比亚通过哈姆雷特之口，质疑了生与死的边界，梦境与现实的界限。',
    significance: '这段关于梦与死亡的独白成为西方文学史上最深刻的哲学思考之一，影响了后世无数关于意识的讨论。',
    source: '莎士比亚《哈姆雷特》第三幕'
  },
  {
    id: 'lit_3',
    category: '文学经典',
    title: '爱丽丝梦游仙境',
    icon: '🐰',
    description: '刘易斯·卡罗尔为小女孩爱丽丝创造了一个荒诞的梦境世界。',
    dreamer: '爱丽丝',
    background: '爱丽丝在河边打瞌睡时进入了奇幻世界。',
    dream: '她追着一只穿马甲的兔子掉进兔子洞，经历了变大变小、参加疯狂茶会、与红皇后赛跑等奇异事件。',
    analysis: '这个梦境反映了儿童的想象力和逻辑的矛盾。变大变小象征成长的焦虑；疯狂茶会的荒谬规则反映了社会礼仪的荒诞；红皇后赛跑则说明了"越努力越原地踏步"的人生困境。',
    significance: '这个童话梦成为心理学研究的经典文本，被用来解释儿童对世界的理解和应对焦虑的方式。',
    source: '刘易斯·卡罗尔《爱丽丝梦游仙境》'
  },
  {
    id: 'lit_4',
    category: '文学经典',
    title: '聊斋志异 - 梦中有梦',
    icon: '👻',
    description: '蒲松龄在《聊斋志异》中创作了大量关于梦的故事。',
    dreamer: 'Various',
    background: '聊斋中的许多故事都是梦中发生或通过梦境相连。',
    dream: '例如《蝴蝶梦》中，庄周梦为蝴蝶，醒来不知自己是庄周还是蝴蝶。',
    analysis: '庄周梦蝶是道家哲学的经典意象，探讨了真实与虚幻的相对性。蒲松龄继承了这种哲学思考，用梦境来模糊生死、人鬼的界限，创造了一个亦真亦幻的艺术世界。',
    significance: '聊斋的梦境故事反映了中国传统文化中"庄周梦蝶"式的哲学思考，具有深刻的玄学意味。',
    source: '蒲松龄《聊斋志异》'
  },
  {
    id: 'lit_5',
    category: '文学经典',
    title: '尤利西斯的梦境',
    icon: '📖',
    description: '乔伊斯在《尤利西斯》中用一整章描写布卢姆的潜意识流动。',
    dreamer: '利奥波德·布卢姆',
    background: '布卢姆是乔伊斯笔下的现代奥德修斯。',
    dream: '在"刻尔吉"一章中，布卢姆经历了意识流式的梦境，包含了过去记忆、广告词、性和死亡的混乱交织。',
    analysis: '乔伊斯用"意识流"技术模仿了梦境的工作方式——时间错乱、因果颠倒、情感驱动。这一章成为现代主义文学描写潜意识的巅峰之作。',
    significance: '乔伊斯的实验证明了文学可以像梦一样工作，让读者直接体验潜意识的流动。',
    source: '詹姆斯·乔伊斯《尤利西斯》'
  }
]

// 历史人物梦境
export const historicalDreams = [
  {
    id: 'his_1',
    category: '历史人物',
    title: '林肯的刺杀梦',
    icon: '🏛️',
    description: '亚伯拉罕·林肯在遇刺前做了一个预言性的梦。',
    dreamer: '亚伯拉罕·林肯',
    background: '1865年4月，美国内战即将结束，林肯遇刺身亡。',
    dream: '林肯梦见自己在白宫行走，周围传来哭泣声。他问侍从是谁在哭，侍从说："是总统，他被暗杀了。"',
    analysis: '虽然这可能是一种事后记忆偏差（人们倾向于记住符合结果的预言），但这个梦仍然具有深刻的象征意义——白宫象征权力中心，哭声象征哀悼。',
    significance: '这个梦成为心理学研究的经典案例，说明人们对重要事件的焦虑如何在梦中以预言的形式呈现。',
    source: '《林肯传》'
  },
  {
    id: 'his_2',
    category: '历史人物',
    title: '马丁·路德·金的梦想',
    icon: '✊',
    description: '这个梦不仅是隐喻，也是马丁·路德·金真实描述的梦境。',
    dreamer: '马丁·路德·金',
    background: '1963年，金博士在华盛顿集会上发表著名演讲。',
    dream: '"我有一个梦想，我梦想有一天..."金博士后来写道，这个梦想在他童年时就曾反复梦到过——黑人和白人孩子手拉手奔跑。',
    analysis: '这个梦象征了种族和解的愿景。孩子们手拉手奔跑象征着纯真的可能性，超越了社会构建的种族障碍。',
    significance: '集体性的梦想可以成为社会变革的愿景。这个梦说明了梦境如何成为个人和集体追求更好世界的动力。',
    source: '《我有一个梦想》演讲及相关文献'
  },
  {
    id: 'his_3',
    category: '历史人物',
    title: '南丁格尔的使命梦',
    icon: '🩺',
    description: '弗洛伦斯·南丁格尔声称她的人生使命来自一个神谕般的梦。',
    dreamer: '弗洛伦斯·南丁格尔',
    background: '南丁格尔是现代护理学的奠基人。',
    dream: '她在26岁时声称听到上帝对她说话，召唤她献身于护理事业。',
    analysis: '在维多利亚时代，女性的职业选择极为有限。南丁格尔用"神谕"的形式来正当化她打破传统的决定。梦境或幻听可能是她潜意识中追求使命感的体现。',
    significance: '这个案例说明，梦境如何帮助人们在困难的社会环境中找到行动的正当性和勇气。',
    source: '南丁格尔传记研究'
  }
]

/**
 * 获取所有案例
 * @returns {Array}
 */
export function getAllCelebrityCases() {
  return [
    ...freudianCases,
    ...celebrityDreams,
    ...literaryDreams,
    ...historicalDreams
  ]
}

/**
 * 按分类获取案例
 * @param {string} category 
 * @returns {Array}
 */
export function getCasesByCategory(category) {
  const allCases = getAllCelebrityCases()
  return allCases.filter(c => c.category === category)
}

/**
 * 获取案例统计
 * @returns {Object}
 */
export function getCaseStatistics() {
  const allCases = getAllCelebrityCases()
  const categories = {}
  
  allCases.forEach(c => {
    categories[c.category] = (categories[c.category] || 0) + 1
  })
  
  return {
    total: allCases.length,
    byCategory: categories
  }
}

/**
 * 获取随机案例
 * @param {number} count 
 * @returns {Array}
 */
export function getRandomCases(count = 3) {
  const allCases = getAllCelebrityCases()
  const shuffled = [...allCases].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

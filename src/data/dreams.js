// 常见梦境词典 - 50+梦境解析
export const dreamDictionary = [
  // 人物类
  {
    key: '梦见自己',
    category: '人物',
    freudian: {
      symbol: '自我映射',
      analysis: '梦中见到自己通常代表潜意识中的自我认知和身份认同。这反映了您当前的心理状态和自我评价。',
      trauma: '可能与童年时期的自我形象形成有关',
      desire: '对自我实现的渴望或对现状的不满',
      meaning: '整体体现为对自身角色和责任的反思'
    },
    mystical: {
      meaning: '代表本人或与本人相关的事物',
      fortune: '吉',
      direction: '东方',
      note: '梦境细节影响具体解读'
    }
  },
  {
    key: '梦见父母',
    category: '人物',
    freudian: {
      symbol: '超我象征',
      analysis: '梦见父母通常反映您内心的道德准则和价值观。可能代表您对权威的态度或童年时期的家庭经历对您的影响。',
      trauma: '可能触及童年时期与父母的未解决冲突',
      desire: '渴望获得认可或回归童年时期的安全感',
      meaning: '体现为您内心对家庭角色和责任的思考'
    },
    mystical: {
      meaning: '梦见父亲预示事业，梦见母亲预示情感',
      fortune: '吉',
      direction: '东方',
      note: '健康相关需注意'
    }
  },
  {
    key: '梦见朋友',
    category: '人物',
    freudian: {
      symbol: '投射与认同',
      analysis: '梦中出现朋友可能代表您性格中与该朋友相似的特质，或者象征您与朋友之间的关系状态。',
      trauma: '可能反映社交焦虑或朋友关系中的创伤',
      desire: '渴望友情或某种社交连接',
      meaning: '体现人际关系的需求和期望'
    },
    mystical: {
      meaning: '代表贵人和帮助',
      fortune: '吉',
      direction: '按方位',
      note: '与梦中朋友的关系影响解读'
    }
  },
  {
    key: '梦见陌生人',
    category: '人物',
    freudian: {
      symbol: '未知自我',
      analysis: '陌生人可能代表您性格中未被认识的侧面，或者象征您对未知的恐惧和好奇。',
      trauma: '可能与童年时期对陌生人的恐惧记忆有关',
      desire: '对新体验或改变的渴望',
      meaning: '反映您对自我探索的态度'
    },
    mystical: {
      meaning: '代表意外之事或小人',
      fortune: '凶',
      direction: '西方',
      note: '需谨言慎行'
    }
  },
  {
    key: '梦见去世的人',
    category: '人物',
    freudian: {
      symbol: '哀伤与整合',
      analysis: '梦见已故亲人通常与哀伤处理和记忆整合有关，也可能象征某种品质的传承。',
      trauma: '可能触及未解决的丧亲之痛',
      desire: '与失去的亲人保持连接的渴望',
      meaning: '体现对生命意义和传承的思考'
    },
    mystical: {
      meaning: '托梦之兆或祖先提醒',
      fortune: '因事而异',
      direction: '北方',
      note: '梦中对话有特殊含义'
    }
  },
  
  // 动物类
  {
    key: '梦见蛇',
    category: '动物',
    freudian: {
      symbol: '潜意识动力',
      analysis: '蛇是最具争议性的梦境符号之一，可能代表潜意识中的性能量、智慧、或潜在的威胁。具体含义需要结合情境判断。',
      trauma: '可能与童年创伤或性相关的恐惧有关',
      desire: '可能代表对转变或重生的渴望',
      meaning: '整体反映潜意识中的原始力量'
    },
    mystical: {
      meaning: '代表智慧、财富或小人',
      fortune: '因颜色和情境而异',
      direction: '按蛇的颜色判断',
      note: '白蛇为吉，黑蛇为凶'
    }
  },
  {
    key: '梦见狗',
    category: '动物',
    freudian: {
      symbol: '忠诚与保护',
      analysis: '狗通常象征忠诚、友谊和保护。梦见狗可能反映您对他人的信任感或您内心渴望被保护的一面。',
      trauma: '可能与被背叛的恐惧有关',
      desire: '对忠诚友谊的渴望',
      meaning: '体现人际关系中的信任问题'
    },
    mystical: {
      meaning: '代表忠诚和守护',
      fortune: '吉',
      direction: '东北方',
      note: '狂犬需防备小人'
    }
  },
  {
    key: '梦见猫',
    category: '动物',
    freudian: {
      symbol: '直觉与神秘',
      analysis: '猫象征直觉、神秘和独立性。梦见猫可能反映您对生活中神秘事物的态度，或您内心被压抑的创造力。',
      trauma: '可能与童年时期对猫的恐惧经历有关',
      desire: '对自由和独立表达的渴望',
      meaning: '体现对女性特质或直觉的接纳程度'
    },
    mystical: {
      meaning: '代表神秘和灵性',
      fortune: '因毛色而异',
      direction: '西方',
      note: '黑猫需注意暗中的变化'
    }
  },
  {
    key: '梦见鸟',
    category: '动物',
    freudian: {
      symbol: '自由与志向',
      analysis: '鸟象征自由、精神追求和高远志向。梦见鸟可能反映您对突破现状的渴望或对精神成长的追求。',
      trauma: '可能与被困住的感觉有关',
      desire: '对自由和解脱的渴望',
      meaning: '体现对更高目标的向往'
    },
    mystical: {
      meaning: '代表消息和希望',
      fortune: '因鸟的种类而异',
      direction: '东方',
      note: '喜鹊为吉，乌鸦为凶'
    }
  },
  {
    key: '梦见鱼',
    category: '动物',
    freudian: {
      symbol: '潜意识信息',
      analysis: '鱼生活在水下，象征潜意识的内容。梦见鱼可能表示您接收到来自潜意识的信息或灵感。',
      trauma: '可能与被困在情感中有关',
      desire: '对情感满足的渴望',
      meaning: '体现创造力和情感的流动'
    },
    mystical: {
      meaning: '代表财富和年年有余',
      fortune: '吉',
      direction: '北方',
      note: '金鱼为吉，鲤鱼跃龙门'
    }
  },
  {
    key: '梦见马',
    category: '动物',
    freudian: {
      symbol: '力量与控制',
      analysis: '马象征力量、速度和自主性。梦见马可能反映您对生活节奏的把控感或对成功的追求。',
      trauma: '可能与失去控制的感觉有关',
      desire: '对力量和自由的渴望',
      meaning: '体现对成功的追求和自我实现'
    },
    mystical: {
      meaning: '代表成功和出行',
      fortune: '吉',
      direction: '南方',
      note: '骑马为得志，野马为难驯'
    }
  },
  {
    key: '梦见蝴蝶',
    category: '动物',
    freudian: {
      symbol: '转变与自由',
      analysis: '蝴蝶象征转变、蜕变和灵魂的自由。梦见蝴蝶表示您正在经历或渴望某种内在的转变。',
      trauma: '可能与对变化的恐惧有关',
      desire: '对自由和改变的渴望',
      meaning: '体现对新生的向往'
    },
    mystical: {
      meaning: '代表爱情和自由',
      fortune: '吉',
      direction: '东南方',
      note: '蝴蝶入宅主喜事'
    }
  },
  
  // 场景类
  {
    key: '梦见家',
    category: '场景',
    freudian: {
      symbol: '心理安全基地',
      analysis: '家象征安全感和归属感。梦见家可能反映您当前的心理状态和对安全感的需求。',
      trauma: '可能与家庭创伤或分离焦虑有关',
      desire: '对安全感和归属感的渴望',
      meaning: '体现内心深处的安全感需求'
    },
    mystical: {
      meaning: '家宅安稳之兆',
      fortune: '吉',
      direction: '中央',
      note: '家宅破损需注意'
    }
  },
  {
    key: '梦见学校',
    category: '场景',
    freudian: {
      symbol: '学习与考验',
      analysis: '学校象征学习场所和社交环境。梦见学校可能反映您正在经历的学习阶段或对学业的担忧。',
      trauma: '可能与学业压力或社交恐惧有关',
      desire: '对知识和成长的渴望',
      meaning: '体现对自我提升的追求'
    },
    mystical: {
      meaning: '代表学业和考试',
      fortune: '因情境而异',
      direction: '文昌位',
      note: '考试顺利为吉'
    }
  },
  {
    key: '梦见医院',
    category: '场景',
    freudian: {
      symbol: '需要疗愈',
      analysis: '医院象征需要疗愈的伤口。梦见医院可能表示您意识到需要处理某些情感或心理问题。',
      trauma: '可能与疾病恐惧或医院经历有关',
      desire: '对康复和更新的渴望',
      meaning: '体现对身心健康的关注'
    },
    mystical: {
      meaning: '代表健康需注意',
      fortune: '凶转吉',
      direction: '医疗位',
      note: '就医检查为宜'
    }
  },
  {
    key: '梦见教堂',
    category: '场景',
    freudian: {
      symbol: '精神寻求',
      analysis: '教堂象征精神寄托和道德准则。梦见教堂可能反映您在寻求生命的意义或面临道德抉择。',
      trauma: '可能与宗教创伤或信仰冲突有关',
      desire: '对精神寄托的渴望',
      meaning: '体现对更高价值的追求'
    },
    mystical: {
      meaning: '代表神明庇佑',
      fortune: '吉',
      direction: '宗教位',
      note: '有求必应'
    }
  },
  {
    key: '梦见墓地',
    category: '场景',
    freudian: {
      symbol: '哀伤与结束',
      analysis: '墓地象征结束和告别。梦见墓地可能表示您正在处理某些已经结束的关系或经历。',
      trauma: '可能与丧亲之痛或对死亡的恐惧有关',
      desire: '对平静和放下的渴望',
      meaning: '体现对过去的告别和对新生的准备'
    },
    mystical: {
      meaning: '代表阴气较重',
      fortune: '凶',
      direction: '阴性',
      note: '宜避忌或化解'
    }
  },
  {
    key: '梦见大海',
    category: '场景',
    freudian: {
      symbol: '潜意识海洋',
      analysis: '大海象征广阔无垠的潜意识。梦见大海可能反映您正在探索未知的自我，或面临人生的大起大落。',
      trauma: '可能与童年溺水经历或对未知的恐惧有关',
      desire: '对自由和无限可能的渴望',
      meaning: '体现对生命广阔性的认知'
    },
    mystical: {
      meaning: '代表胸襟广阔',
      fortune: '因情境而异',
      direction: '北方',
      note: '风平浪静为吉，波涛汹涌需谨慎'
    }
  },
  
  // 行为类
  {
    key: '梦见飞行',
    category: '行为',
    freudian: {
      symbol: '自由与超越',
      analysis: '飞行象征自由、抱负和超越限制的渴望。这是非常积极的梦境，表示您渴望突破现状。',
      trauma: '可能与坠落恐惧有关',
      desire: '对自由和成就的渴望',
      meaning: '体现对自我超越的追求'
    },
    mystical: {
      meaning: '代表青云直上',
      fortune: '大吉',
      direction: '高空',
      note: '飞得越高越吉'
    }
  },
  {
    key: '梦见坠落',
    category: '行为',
    freudian: {
      symbol: '失控与焦虑',
      analysis: '坠落象征失控感和安全感缺失。这反映您可能在现实生活中感到无法掌控局面。',
      trauma: '可能与童年坠落经历或被抛弃的恐惧有关',
      desire: '对安全感的渴望',
      meaning: '体现对失控的焦虑'
    },
    mystical: {
      meaning: '代表失势或失误',
      fortune: '凶',
      direction: '下方',
      note: '需谨慎行事'
    }
  },
  {
    key: '梦见死亡',
    category: '行为',
    freudian: {
      symbol: '转变与重生',
      analysis: '死亡象征某种结束和新开始的过渡。这通常不是负面梦境，而是表示您正在经历重要的转变。',
      trauma: '可能与死亡恐惧或失去的恐惧有关',
      desire: '对新开始的渴望',
      meaning: '体现对生命转变的接受'
    },
    mystical: {
      meaning: '代表生机的转变',
      fortune: '否极泰来',
      direction: '轮回',
      note: '死而复生为吉兆'
    }
  },
  {
    key: '梦见追赶',
    category: '行为',
    freudian: {
      symbol: '逃避与压力',
      analysis: '被追赶象征您正在逃避某些问题或压力。这表示您生活中存在需要面对但尚未解决的问题。',
      trauma: '可能与童年被追逐的经历有关',
      desire: '对逃避现实的渴望',
      meaning: '体现需要面对的压力'
    },
    mystical: {
      meaning: '代表是非小人',
      fortune: '凶',
      direction: '追者方位',
      note: '宜查明原因'
    }
  },
  {
    key: '梦见考试',
    category: '行为',
    freudian: {
      symbol: '评估与准备',
      analysis: '考试象征被评估的感觉和对准备的焦虑。这反映您可能在现实生活中感到被考验。',
      trauma: '可能与童年考试焦虑有关',
      desire: '对被认可的渴望',
      meaning: '体现对自我能力的检验'
    },
    mystical: {
      meaning: '代表考验将至',
      fortune: '因成绩而异',
      direction: '文昌位',
      note: '准备充分则吉'
    }
  },
  {
    key: '梦见迷路',
    category: '行为',
    freudian: {
      symbol: '迷失与寻找',
      analysis: '迷路象征方向感的缺失和迷茫。这表示您可能在生活中失去了方向或目标。',
      trauma: '可能与童年迷路的经历有关',
      desire: '对明确方向的渴望',
      meaning: '体现对人生方向的思考'
    },
    mystical: {
      meaning: '代表困惑与选择',
      fortune: '因结果而异',
      direction: '不确定',
      note: '找人指路为吉'
    }
  },
  {
    key: '梦见穿衣',
    category: '行为',
    freudian: {
      symbol: '身份与角色',
      analysis: '穿衣象征您准备呈现的自我形象。这反映您在不同场合的角色扮演和身份认同。',
      trauma: '可能与身体形象问题有关',
      desire: '对更好形象的渴望',
      meaning: '体现对社交形象的重视'
    },
    mystical: {
      meaning: '代表身份地位',
      fortune: '因衣物而异',
      direction: '衣橱方位',
      note: '华服为吉，破衣为凶'
    }
  },
  {
    key: '梦见吃东西',
    category: '行为',
    freudian: {
      symbol: '满足与滋养',
      analysis: '吃东西象征需求的满足和滋养。这可能表示您正在获得情感或精神上的满足。',
      trauma: '可能与进食障碍有关',
      desire: '对满足感的渴望',
      meaning: '体现对滋养和满足的需求'
    },
    mystical: {
      meaning: '代表财运食禄',
      fortune: '吉',
      direction: '餐厅方位',
      note: '山珍海味为富'
    }
  },
  {
    key: '梦见哭泣',
    category: '行为',
    freudian: {
      symbol: '释放与疗愈',
      analysis: '哭泣象征情感的释放和疗愈。这是非常健康的梦境，表示您的情感正在得到处理。',
      trauma: '可能与被压抑的情感有关',
      desire: '对情感释放的渴望',
      meaning: '体现情感的自然流动'
    },
    mystical: {
      meaning: '代表悲伤转化',
      fortune: '凶转吉',
      direction: '哭泣方位',
      note: '哭后有笑'
    }
  },
  {
    key: '梦见刷牙',
    category: '行为',
    freudian: {
      symbol: '清洁与准备',
      analysis: '刷牙象征清洁和准备。这可能表示您想要以更好的状态面对他人。',
      trauma: '可能与牙齿健康焦虑有关',
      desire: '对形象的在意',
      meaning: '体现对他人的尊重'
    },
    mystical: {
      meaning: '代表口舌是非',
      fortune: '因情境而异',
      direction: '口腔方位',
      note: '干净为洁身自好'
    }
  },
  
  // 自然现象类
  {
    key: '梦见下雨',
    category: '自然',
    freudian: {
      symbol: '情感释放',
      analysis: '雨象征情感的释放和洗礼。这可能表示您需要表达或释放被压抑的情感。',
      trauma: '可能与童年雨天的不愉快经历有关',
      desire: '对情感净化的渴望',
      meaning: '体现情感的流动和释放'
    },
    mystical: {
      meaning: '代表财运和机遇',
      fortune: '因雨势而异',
      direction: '水方位',
      note: '细雨为吉，暴雨为凶'
    }
  },
  {
    key: '梦见火灾',
    category: '自然',
    freudian: {
      symbol: '激情与破坏',
      analysis: '火象征激情、愤怒或转化的力量。梦见火灾可能表示您内心有被压抑的强烈情感。',
      trauma: '可能与火灾恐惧或热恋经历有关',
      desire: '对激情或改变的渴望',
      meaning: '体现内在力量的双面性'
    },
    mystical: {
      meaning: '代表红火和热情',
      fortune: '因情境而异',
      direction: '南方',
      note: '小心火灾，防火防盗'
    }
  },
  {
    key: '梦见下雪',
    category: '自然',
    freudian: {
      symbol: '纯净与休眠',
      analysis: '雪象征纯净、冷静和休眠状态。这可能表示您需要一段时间的沉淀和思考。',
      trauma: '可能与寒冷童年的记忆有关',
      desire: '对平静和纯净的渴望',
      meaning: '体现对内心平静的追求'
    },
    mystical: {
      meaning: '代表清净和祥瑞',
      fortune: '吉',
      direction: '北方',
      note: '瑞雪兆丰年'
    }
  },
  {
    key: '梦见雷电',
    category: '自然',
    freudian: {
      symbol: '突然启示',
      analysis: '雷电象征突然的启示或震撼。这可能表示您突然意识到了某些重要的事情。',
      trauma: '可能与童年被雷吓到的经历有关',
      desire: '对突破的渴望',
      meaning: '体现突如其来的改变'
    },
    mystical: {
      meaning: '代表天谴和警示',
      fortune: '凶',
      direction: '天象',
      note: '宜反省自身'
    }
  },
  {
    key: '梦见太阳',
    category: '自然',
    freudian: {
      symbol: '阳性力量',
      analysis: '太阳象征意识、力量和希望。梦见太阳表示您内心充满正能量。',
      trauma: '一般无创伤关联',
      desire: '对光明和希望的渴望',
      meaning: '体现积极向上的心态'
    },
    mystical: {
      meaning: '代表光明和权力',
      fortune: '大吉',
      direction: '东方',
      note: '旭日东升为最佳'
    }
  },
  {
    key: '梦见月亮',
    category: '自然',
    freudian: {
      symbol: '阴性力量',
      analysis: '月亮象征潜意识、女性力量和情感。梦见月亮表示您对内在世界的关注。',
      trauma: '可能与母亲意象有关',
      desire: '对情感满足的渴望',
      meaning: '体现情感和直觉的作用'
    },
    mystical: {
      meaning: '代表阴柔之美',
      fortune: '吉',
      direction: '西方',
      note: '满月为圆满'
    }
  },
  
  // 物品类
  {
    key: '梦见镜子',
    category: '物品',
    freudian: {
      symbol: '自我认知',
      analysis: '镜子象征自我反思和真实面貌。梦见镜子表示您正在审视自己的内心。',
      trauma: '可能与外貌焦虑有关',
      desire: '对真实自我的渴望',
      meaning: '体现自我认知的需求'
    },
    mystical: {
      meaning: '代表对照和反思',
      fortune: '因镜中影像而异',
      direction: '光明处',
      note: '镜中清晰为吉'
    }
  },
  {
    key: '梦见钥匙',
    category: '物品',
    freudian: {
      symbol: '解锁与机会',
      analysis: '钥匙象征解锁潜能或获得机会。梦见钥匙表示您可能即将获得某种突破。',
      trauma: '可能与被锁住的恐惧有关',
      desire: '对突破的渴望',
      meaning: '体现对新机会的期待'
    },
    mystical: {
      meaning: '代表机会和财运',
      fortune: '大吉',
      direction: '金方位',
      note: '获得钥匙为得权'
    }
  },
  {
    key: '梦见钱',
    category: '物品',
    freudian: {
      symbol: '价值与力量',
      analysis: '钱象征价值感和自我价值。梦见钱可能反映您对成功和安全感的追求。',
      trauma: '可能与贫困恐惧有关',
      desire: '对安全感的渴望',
      meaning: '体现对自我价值的认可'
    },
    mystical: {
      meaning: '代表财运',
      fortune: '因金额和情境而异',
      direction: '财位',
      note: '捡钱为得财，丢钱为破财'
    }
  },
  {
    key: '梦见书',
    category: '物品',
    freudian: {
      symbol: '知识与智慧',
      analysis: '书象征知识、智慧和指导。梦见书可能表示您正在寻求答案或指引。',
      trauma: '一般无创伤关联',
      desire: '对知识的渴望',
      meaning: '体现对学习和成长的追求'
    },
    mystical: {
      meaning: '代表学业和名声',
      fortune: '吉',
      direction: '文昌位',
      note: '藏书为积德'
    }
  },
  {
    key: '梦见车',
    category: '物品',
    freudian: {
      symbol: '人生方向',
      analysis: '车象征人生方向和自我控制。梦见车可能反映您对自己人生道路的态度。',
      trauma: '可能与交通事故有关',
      desire: '对掌控感的渴望',
      meaning: '体现对人生方向的思考'
    },
    mystical: {
      meaning: '代表出行和进步',
      fortune: '因车况而异',
      direction: '道路方向',
      note: '新车为新发展'
    }
  },
  {
    key: '梦见手机',
    category: '物品',
    freudian: {
      symbol: '连接与沟通',
      analysis: '手机象征与他人的连接和沟通。梦见手机可能表示您担心与某人的联系。',
      trauma: '可能与错过重要电话的焦虑有关',
      desire: '对沟通的渴望',
      meaning: '体现对人际关系的关注'
    },
    mystical: {
      meaning: '代表消息和缘分',
      fortune: '因情境而异',
      direction: '信息方位',
      note: '通话顺畅为吉'
    }
  },
  
  // 数字与颜色
  {
    key: '梦见数字',
    category: '特殊',
    freudian: {
      symbol: '秩序与意义',
      analysis: '特定数字在梦中出现可能具有个人意义，反映您对秩序和意义的追求。',
      trauma: '可能与特定数字的创伤记忆有关',
      desire: '对确定性的渴望',
      meaning: '体现对重要事物的标记'
    },
    mystical: {
      meaning: '数字有特定五行',
      fortune: '因数字而异',
      direction: '数理学',
      note: '8为财，6为顺，9为久'
    }
  },
  {
    key: '梦见白色',
    category: '特殊',
    freudian: {
      symbol: '纯净与死亡',
      analysis: '白色象征纯净或死亡的双重含义，需要结合具体情境判断。',
      trauma: '可能与丧葬经历有关',
      desire: '对纯净或平静的渴望',
      meaning: '体现对纯洁的追求或对死亡的态度'
    },
    mystical: {
      meaning: '代表丧事或纯洁',
      fortune: '因情境而异',
      direction: '西方',
      note: '白事需谨慎'
    }
  },
  {
    key: '梦见红色',
    category: '特殊',
    freudian: {
      symbol: '激情与危险',
      analysis: '红色象征激情、愤怒或危险。这是一个强烈的颜色，反映强烈的情感。',
      trauma: '可能与创伤记忆中的红色有关',
      desire: '对激情的渴望',
      meaning: '体现情感的能量'
    },
    mystical: {
      meaning: '代表喜庆和危险',
      fortune: '大吉或大凶',
      direction: '南方',
      note: '喜事为吉，血光为凶'
    }
  },
  {
    key: '梦见黑色',
    category: '特殊',
    freudian: {
      symbol: '未知与恐惧',
      analysis: '黑色象征未知、恐惧或被压抑的内容。梦见黑色可能表示您正在面对阴影。',
      trauma: '可能与黑暗恐惧症有关',
      desire: '对未知的探索或恐惧',
      meaning: '体现对阴影面的接纳'
    },
    mystical: {
      meaning: '代表神秘和阴邪',
      fortune: '凶',
      direction: '北方',
      note: '宜化解'
    }
  },
  {
    key: '梦见黄色',
    category: '特殊',
    freudian: {
      symbol: '活力与警告',
      analysis: '黄色象征活力、快乐或警告。具体含义需要结合情境判断。',
      trauma: '一般无创伤关联',
      desire: '对快乐的渴望',
      meaning: '体现对积极生活的追求'
    },
    mystical: {
      meaning: '代表财富和权力',
      fortune: '吉',
      direction: '中央',
      note: '金黄为贵'
    }
  },
  {
    key: '梦见牙齿脱落',
    category: '特殊',
    freudian: {
      symbol: '焦虑与失控',
      analysis: '牙齿脱落是最常见的焦虑梦之一，通常反映对衰老、失去吸引力或无力感的恐惧。',
      trauma: '可能与童年换牙期的焦虑记忆有关',
      desire: '对保持控制力和自信的渴望',
      meaning: '体现对自身形象和能力的担忧'
    },
    mystical: {
      meaning: '预示亲人健康问题或自身财运变化',
      fortune: '平',
      direction: '北方',
      note: '上牙主长辈，下牙主晚辈'
    }
  },
  {
    key: '梦见怀孕',
    category: '人物',
    freudian: {
      symbol: '创造力与新生',
      analysis: '梦见怀孕象征内心新想法、新项目或新阶段的孕育。不一定与实际的生育欲望相关。',
      trauma: '可能与对生命责任的焦虑有关',
      desire: '对创造和成就的渴望',
      meaning: '体现内心某种潜能正在成长'
    },
    mystical: {
      meaning: '预示财运或新机遇即将到来',
      fortune: '吉',
      direction: '东方',
      note: '男梦主财，女梦主喜'
    }
  },
  {
    key: '梦见结婚',
    category: '人物',
    freudian: {
      symbol: '结合与承诺',
      analysis: '梦见结婚象征内心两种对立特质的整合，或对某种承诺的恐惧与期待。',
      trauma: '可能与亲密关系中的不安全感有关',
      desire: '对稳定关系或自我完整的渴望',
      meaning: '体现对承诺和责任的复杂情感'
    },
    mystical: {
      meaning: '预示合作或新关系的开始',
      fortune: '吉',
      direction: '南方',
      note: '未婚主喜，已婚主财'
    }
  },
  {
    key: '梦见婴儿',
    category: '人物',
    freudian: {
      symbol: '纯真与脆弱',
      analysis: '婴儿象征内心纯真、脆弱的一面，或代表某个新开始的计划。',
      trauma: '可能与童年被忽视的经历有关',
      desire: '对关爱和被照顾的渴望',
      meaning: '体现内心需要呵护的部分'
    },
    mystical: {
      meaning: '预示新开始或贵人相助',
      fortune: '吉',
      direction: '东方',
      note: '婴儿笑主吉，哭主忧'
    }
  },
  {
    key: '梦见老虎',
    category: '动物',
    freudian: {
      symbol: '力量与威胁',
      analysis: '老虎象征强大的本能冲动或外在威胁，也可能代表您内心被压抑的愤怒。',
      trauma: '可能与童年时期对强权的恐惧有关',
      desire: '对力量和支配地位的渴望',
      meaning: '体现对权威或危险的态度'
    },
    mystical: {
      meaning: '预示权力、威严或潜在危险',
      fortune: '平',
      direction: '西方',
      note: '虎啸主贵，虎扑主灾'
    }
  },
  {
    key: '梦见龙',
    category: '动物',
    freudian: {
      symbol: '崇高理想',
      analysis: '龙象征超越性的力量、智慧或理想化的自我形象。',
      trauma: '一般无创伤关联',
      desire: '对成就和超越的渴望',
      meaning: '体现对自我实现的追求'
    },
    mystical: {
      meaning: '大吉之兆，预示飞黄腾达',
      fortune: '大吉',
      direction: '东方',
      note: '龙为百鳞之长，主贵不可言'
    }
  },
  {
    key: '梦见凤凰',
    category: '动物',
    freudian: {
      symbol: '重生与升华',
      analysis: '凤凰象征从困境中重生、自我更新和精神升华。',
      trauma: '可能与经历重大挫折后的恢复有关',
      desire: '对蜕变和重生的渴望',
      meaning: '体现对生命循环和更新的理解'
    },
    mystical: {
      meaning: '大吉之兆，预示时来运转',
      fortune: '大吉',
      direction: '南方',
      note: '凤凰涅槃，主否极泰来'
    }
  },
  {
    key: '梦见乌龟',
    category: '动物',
    freudian: {
      symbol: '防御与耐心',
      analysis: '乌龟象征自我保护、耐心和长寿，也可能反映退缩倾向。',
      trauma: '可能与需要过度自我保护的经历有关',
      desire: '对安全和稳定的渴望',
      meaning: '体现对节奏和自我保护的态度'
    },
    mystical: {
      meaning: '预示长寿、稳重或贵人相助',
      fortune: '吉',
      direction: '北方',
      note: '龟为长寿之征，主福寿'
    }
  },
  {
    key: '梦见蜘蛛',
    category: '动物',
    freudian: {
      symbol: '控制与纠缠',
      analysis: '蜘蛛象征控制欲、纠缠的关系或精心编织的计划。',
      trauma: '可能与被控制或纠缠的关系经历有关',
      desire: '对掌控局面的渴望',
      meaning: '体现对关系动态的思考'
    },
    mystical: {
      meaning: '预示财运或小人纠缠',
      fortune: '平',
      direction: '中央',
      note: '蜘蛛结网主财，被咬主小人'
    }
  },
  {
    key: '梦见狼',
    category: '动物',
    freudian: {
      symbol: '本能与孤独',
      analysis: '狼象征原始本能、孤独感或对群体的渴望与恐惧。',
      trauma: '可能与被群体排斥的经历有关',
      desire: '对归属感和自由的矛盾渴望',
      meaning: '体现对社交关系的态度'
    },
    mystical: {
      meaning: '预示竞争、背叛或贵人',
      fortune: '平',
      direction: '西北',
      note: '狼嚎主忧，狼退主吉'
    }
  },
  {
    key: '梦见电梯',
    category: '场景',
    freudian: {
      symbol: '社会地位变化',
      analysis: '电梯象征社会地位的升降、事业起伏或情感波动。',
      trauma: '可能与事业挫折或地位变化有关',
      desire: '对上升和成功的渴望',
      meaning: '体现对人生阶段过渡的感受'
    },
    mystical: {
      meaning: '预示事业升降或运势变化',
      fortune: '平',
      direction: '中央',
      note: '上升主吉，下降主忧'
    }
  },
  {
    key: '梦见桥梁',
    category: '场景',
    freudian: {
      symbol: '过渡与连接',
      analysis: '桥梁象征人生阶段的过渡、两种状态的连接或决策点。',
      trauma: '可能与重大人生转折的焦虑有关',
      desire: '对顺利过渡和连接的渴望',
      meaning: '体现对变化和过渡的态度'
    },
    mystical: {
      meaning: '预示机遇、连接或沟通',
      fortune: '吉',
      direction: '东方',
      note: '桥通两岸，主贵人相助'
    }
  },
  {
    key: '梦见山洞',
    category: '场景',
    freudian: {
      symbol: '潜意识深处',
      analysis: '山洞象征潜意识的深处、子宫般的安全感或未知的恐惧。',
      trauma: '可能与对未知的深层恐惧有关',
      desire: '对安全庇护和探索未知的矛盾渴望',
      meaning: '体现对自我深层探索的态度'
    },
    mystical: {
      meaning: '预示隐秘之事或贵人藏处',
      fortune: '平',
      direction: '北方',
      note: '入洞主藏，出洞主显'
    }
  },
  {
    key: '梦见花园',
    category: '场景',
    freudian: {
      symbol: '心灵成长',
      analysis: '花园象征心灵的成长、情感的培育或创造力的绽放。',
      trauma: '一般无创伤关联',
      desire: '对美好和成长的渴望',
      meaning: '体现对内心世界的呵护'
    },
    mystical: {
      meaning: '预示人缘、财运或桃花运',
      fortune: '吉',
      direction: '东方',
      note: '花开主喜，花谢主忧'
    }
  },
  {
    key: '梦见森林',
    category: '场景',
    freudian: {
      symbol: '未知与探索',
      analysis: '森林象征潜意识的深处、未知领域或生命的复杂性。',
      trauma: '可能与迷失方向的经历有关',
      desire: '对探索和发现的渴望',
      meaning: '体现对复杂环境的适应态度'
    },
    mystical: {
      meaning: '预示机遇、挑战或贵人',
      fortune: '平',
      direction: '东方',
      note: '林中见光主吉，迷路主忧'
    }
  },
  {
    key: '梦见跑步',
    category: '行为',
    freudian: {
      symbol: '逃避与追求',
      analysis: '跑步象征逃避某种压力或追求某个目标，反映当前生活节奏。',
      trauma: '可能与长期压力或逃避行为有关',
      desire: '对自由和目标的追求',
      meaning: '体现对生活节奏的感受'
    },
    mystical: {
      meaning: '预示事业进展或健康变化',
      fortune: '平',
      direction: '东方',
      note: '快跑主急，慢跑主稳'
    }
  },
  {
    key: '梦见跳舞',
    category: '行为',
    freudian: {
      symbol: '自由与表达',
      analysis: '跳舞象征情感的自由表达、身心的和谐或对快乐的追求。',
      trauma: '可能与情感压抑的经历有关',
      desire: '对自由表达和快乐的渴望',
      meaning: '体现对情感释放的态度'
    },
    mystical: {
      meaning: '预示喜庆、人缘或桃花运',
      fortune: '吉',
      direction: '南方',
      note: '独舞主思，群舞主喜'
    }
  },
  {
    key: '梦见唱歌',
    category: '行为',
    freudian: {
      symbol: '情感宣泄',
      analysis: '唱歌象征情感的宣泄、自我表达或内心喜悦的流露。',
      trauma: '可能与情感表达受阻的经历有关',
      desire: '对表达和被倾听的渴望',
      meaning: '体现对情感表达的态度'
    },
    mystical: {
      meaning: '预示喜事、人缘或口舌',
      fortune: '吉',
      direction: '南方',
      note: '歌声悦耳主吉，嘶哑主忧'
    }
  },
  {
    key: '梦见游泳',
    category: '行为',
    freudian: {
      symbol: '情感 navigate',
      analysis: '游泳象征在情感或潜意识中 navigate，反映对情感环境的适应能力。',
      trauma: '可能与情感淹没的经历有关',
      desire: '对情感自由和掌控的渴望',
      meaning: '体现对情感环境的适应态度'
    },
    mystical: {
      meaning: '预示财运、事业或健康',
      fortune: '吉',
      direction: '北方',
      note: '顺游主吉，溺水主忧'
    }
  },
  {
    key: '梦见爬山',
    category: '行为',
    freudian: {
      symbol: '目标追求',
      analysis: '爬山象征对目标的追求、克服困难的决心或个人成长。',
      trauma: '可能与长期奋斗的压力有关',
      desire: '对成就和超越的渴望',
      meaning: '体现对挑战和成就的态度'
    },
    mystical: {
      meaning: '预示事业上升或贵人相助',
      fortune: '吉',
      direction: '中央',
      note: '登顶主大吉，半途而废主平'
    }
  },
  {
    key: '梦见戒指',
    category: '物品',
    freudian: {
      symbol: '承诺与束缚',
      analysis: '戒指象征承诺、束缚或完整的循环，反映对关系的态度。',
      trauma: '可能与承诺恐惧或关系束缚有关',
      desire: '对完整和永恒的渴望',
      meaning: '体现对承诺和束缚的复杂情感'
    },
    mystical: {
      meaning: '预示婚缘、财运或约束',
      fortune: '吉',
      direction: '西方',
      note: '戴戒主喜，失戒主忧'
    }
  },
  {
    key: '梦见手表',
    category: '物品',
    freudian: {
      symbol: '时间焦虑',
      analysis: '手表象征对时间的焦虑、生活节奏的压力或对衰老的恐惧。',
      trauma: '可能与 deadline 压力或时间紧迫感有关',
      desire: '对掌控时间和节奏的渴望',
      meaning: '体现对时间的态度'
    },
    mystical: {
      meaning: '预示时机、机遇或寿命',
      fortune: '平',
      direction: '中央',
      note: '表走主时来，表停主阻滞'
    }
  },
  {
    key: '梦见刀剑',
    category: '物品',
    freudian: {
      symbol: '冲突与决断',
      analysis: '刀剑象征冲突、决断力或攻击性，反映内心的斗争。',
      trauma: '可能与冲突或攻击经历有关',
      desire: '对力量和决断的渴望',
      meaning: '体现对冲突和权力的态度'
    },
    mystical: {
      meaning: '预示竞争、官非或权力',
      fortune: '平',
      direction: '西方',
      note: '持剑主权，被刺主灾'
    }
  },
  {
    key: '梦见棺材',
    category: '特殊',
    freudian: {
      symbol: '终结与重生',
      analysis: '棺材象征某种状态的终结、对死亡的思考或重生的前奏。',
      trauma: '可能与死亡焦虑或重大失落有关',
      desire: '对结束和新开始的渴望',
      meaning: '体现对生命循环的理解'
    },
    mystical: {
      meaning: '预示升官发财或重大转变',
      fortune: '大吉',
      direction: '北方',
      note: '见棺主财，入棺主贵'
    }
  },
  {
    key: '梦见鬼',
    category: '特殊',
    freudian: {
      symbol: '被压抑的部分',
      analysis: '梦见鬼象征被压抑的情感、未解决的 guilt 或内心的恐惧。',
      trauma: '可能与未处理的创伤或 guilt 有关',
      desire: '对解脱和面对恐惧的渴望',
      meaning: '体现对被压抑部分的态度'
    },
    mystical: {
      meaning: '预示小人、疾病或祖先警示',
      fortune: '凶',
      direction: '北方',
      note: '鬼笑主灾，鬼哭主吉'
    }
  },
  {
    key: '梦见神仙',
    category: '特殊',
    freudian: {
      symbol: '理想自我',
      analysis: '神仙象征理想化的自我、超越性的智慧或内心对完美的追求。',
      trauma: '一般无创伤关联',
      desire: '对超越和智慧的渴望',
      meaning: '体现对理想自我的追求'
    },
    mystical: {
      meaning: '大吉之兆，预示贵人相助',
      fortune: '大吉',
      direction: '天',
      note: '神赐主福，神怒主灾'
    }
  },
  {
    key: '梦见洪水',
    category: '自然',
    freudian: {
      symbol: '情感淹没',
      analysis: '洪水象征被情感淹没、失控感或潜意识中压抑内容的爆发。',
      trauma: '可能与情感创伤或失控经历有关',
      desire: '对情感释放和净化的渴望',
      meaning: '体现对情感强度的感受'
    },
    mystical: {
      meaning: '预示财运、变动或灾难',
      fortune: '平',
      direction: '北方',
      note: '洪水退去主吉，淹没主灾'
    }
  },
  {
    key: '梦见地震',
    category: '自然',
    freudian: {
      symbol: '根基动摇',
      analysis: '地震象征内心根基的动摇、安全感受到威胁或重大变化的前兆。',
      trauma: '可能与安全感丧失的经历有关',
      desire: '对稳定和安全的渴望',
      meaning: '体现对变化和安全的态度'
    },
    mystical: {
      meaning: '预示重大变动或贵人出现',
      fortune: '平',
      direction: '中央',
      note: '震后重建主吉，持续震动主忧'
    }
  },
  {
    key: '梦见彩虹',
    category: '自然',
    freudian: {
      symbol: '希望与和解',
      analysis: '彩虹象征希望、和解或困境后的美好前景。',
      trauma: '一般无创伤关联',
      desire: '对美好和希望的渴望',
      meaning: '体现对乐观和希望的态度'
    },
    mystical: {
      meaning: '大吉之兆，预示好运来临',
      fortune: '大吉',
      direction: '东方',
      note: '彩虹为天地交泰之象，主大吉'
    }
  },
  {
    key: '梦见星星',
    category: '自然',
    freudian: {
      symbol: '希望与指引',
      analysis: '星星象征希望、指引或遥远的理想，反映内心的向往。',
      trauma: '一般无创伤关联',
      desire: '对理想和希望的渴望',
      meaning: '体现对远大目标的态度'
    },
    mystical: {
      meaning: '预示贵人、机遇或名声',
      fortune: '吉',
      direction: '天',
      note: '星明主吉，星落主忧'
    }
  },
  {
    key: '梦见头发',
    category: '特殊',
    freudian: {
      symbol: '力量与形象',
      analysis: '头发象征力量、形象和性感，反映对自我形象的关注。',
      trauma: '可能与形象受损的经历有关',
      desire: '对魅力和力量的渴望',
      meaning: '体现对自我形象的态度'
    },
    mystical: {
      meaning: '预示烦恼、健康或财运',
      fortune: '平',
      direction: '东方',
      note: '长发主福，脱发主忧'
    }
  },
  {
    key: '梦见血',
    category: '特殊',
    freudian: {
      symbol: '生命力与创伤',
      analysis: '血象征生命力、激情或创伤，反映对生命能量的感受。',
      trauma: '可能与身体创伤或情感伤害有关',
      desire: '对活力和生命力的渴望',
      meaning: '体现对生命能量的态度'
    },
    mystical: {
      meaning: '预示财运、健康或灾祸',
      fortune: '平',
      direction: '南方',
      note: '见血主财，大出血主灾'
    }
  }
]

// 快捷标签
export const quickTags = [
  { label: '飞行', icon: '🕊️' },
  { label: '坠落', icon: '⬇️' },
  { label: '死亡', icon: '💀' },
  { label: '蛇', icon: '🐍' },
  { label: '水', icon: '🌊' },
  { label: '火', icon: '🔥' },
  { label: '追逐', icon: '🏃' },
  { label: '考试', icon: '📝' },
  { label: '迷路', icon: '❓' },
  { label: '死亡亲人', icon: '👻' },
  { label: '房子', icon: '🏠' },
  { label: '车子', icon: '🚗' },
  { label: '钱', icon: '💰' },
  { label: '镜子', icon: '🪞' },
  { label: '狗', icon: '🐕' },
  { label: '猫', icon: '🐱' },
  { label: '鸟', icon: '🐦' },
  { label: '鱼', icon: '🐟' },
  { label: '蝴蝶', icon: '🦋' },
  { label: '下雨', icon: '🌧️' },
  { label: '下雪', icon: '❄️' },
  { label: '雷电', icon: '⚡' },
  { label: '太阳', icon: '☀️' },
  { label: '月亮', icon: '🌙' },
  { label: '吃东西', icon: '🍽️' },
  { label: '哭泣', icon: '😢' },
  { label: '飞翔', icon: '✈️' },
  { label: '牙齿', icon: '🦷' },
  { label: '血', icon: '🩸' },
  { label: '坟墓', icon: '🪦' }
]

// 预设梦境标签
export const presetDreamTags = [
  { id: 'tag_flying', name: '飞行', icon: '🕊️', color: '#8b5cf6', category: '行为' },
  { id: 'tag_falling', name: '坠落', icon: '⬇️', color: '#f59e0b', category: '行为' },
  { id: 'tag_death', name: '死亡', icon: '💀', color: '#6b7280', category: '特殊' },
  { id: 'tag_snake', name: '蛇', icon: '🐍', color: '#22c55e', category: '动物' },
  { id: 'tag_water', name: '水', icon: '🌊', color: '#06b6d4', category: '自然' },
  { id: 'tag_fire', name: '火', icon: '🔥', color: '#ef4444', category: '自然' },
  { id: 'tag_chase', name: '追逐', icon: '🏃', color: '#f97316', category: '行为' },
  { id: 'tag_exam', name: '考试', icon: '📝', color: '#3b82f6', category: '行为' },
  { id: 'tag_lost', name: '迷路', icon: '❓', color: '#eab308', category: '行为' },
  { id: 'tag_dead_person', name: '死亡亲人', icon: '👻', color: '#a855f7', category: '人物' },
  { id: 'tag_house', name: '房子', icon: '🏠', color: '#84cc16', category: '场景' },
  { id: 'tag_car', name: '车子', icon: '🚗', color: '#ec4899', category: '物品' },
  { id: 'tag_money', name: '钱', icon: '💰', color: '#eab308', category: '物品' },
  { id: 'tag_mirror', name: '镜子', icon: '🪞', color: '#94a3b8', category: '物品' },
  { id: 'tag_dog', name: '狗', icon: '🐕', color: '#d97706', category: '动物' },
  { id: 'tag_cat', name: '猫', icon: '🐱', color: '#f472b6', category: '动物' },
  { id: 'tag_bird', name: '鸟', icon: '🐦', color: '#14b8a6', category: '动物' },
  { id: 'tag_fish', name: '鱼', icon: '🐟', color: '#0ea5e9', category: '动物' },
  { id: 'tag_butterfly', name: '蝴蝶', icon: '🦋', color: '#a78bfa', category: '动物' },
  { id: 'tag_rain', name: '下雨', icon: '🌧️', color: '#64748b', category: '自然' },
  { id: 'tag_snow', name: '下雪', icon: '❄️', color: '#bfdbfe', category: '自然' },
  { id: 'tag_thunder', name: '雷电', icon: '⚡', color: '#fbbf24', category: '自然' },
  { id: 'tag_sun', name: '太阳', icon: '☀️', color: '#fb923c', category: '自然' },
  { id: 'tag_moon', name: '月亮', icon: '🌙', color: '#cbd5e1', category: '自然' },
  { id: 'tag_eating', name: '吃东西', icon: '🍽️', color: '#fb7185', category: '行为' },
  { id: 'tag_crying', name: '哭泣', icon: '😢', color: '#60a5fa', category: '行为' },
  { id: 'tag_flying_dream', name: '飞翔', icon: '✈️', color: '#818cf8', category: '行为' },
  { id: 'tag_teeth', name: '牙齿', icon: '🦷', color: '#f472b6', category: '特殊' },
  { id: 'tag_blood', name: '血', icon: '🩸', color: '#dc2626', category: '特殊' },
  { id: 'tag_grave', name: '坟墓', icon: '🪦', color: '#78716c', category: '特殊' }
]

// 分类
export const categories = ['人物', '动物', '场景', '行为', '自然', '物品', '特殊']

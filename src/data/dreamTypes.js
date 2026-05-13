/**
 * 梦境类型知识库 - 扩充版
 * 10种梦境类型的详细解读
 * 每种类型包含：常见场景、心理学解释、文化含义、丰富案例
 */

// 梦境类型详细定义
export const dreamTypes = {
  flying: {
    id: 'flying',
    name: '飞行梦',
    icon: '🛫',
    color: '#8b5cf6',
    commonScenes: [
      '在云层中自由飞翔',
      '像鸟一样展开翅膀',
      '漂浮在城市上空',
      '飞行时突然下坠',
      '轻松地滑翔越过山川'
    ],
    psychology: {
      summary: '飞行梦是最常见的梦境类型之一，通常与自由、野心和逃避现实的心理需求相关。',
      freudian: '弗洛伊德认为飞行梦象征着对自由的渴望和性欲的表达，代表潜意识中对解脱和超越的追求。',
      jungian: '荣格将飞行视为超越自我限制的象征，代表精神层面的提升和个人成长。飞行高度往往反映个人的志向和自我评价。',
      modern: '现代心理学认为飞行梦反映了大脑对压力和限制的释放，是处理焦虑和寻找解决方案的潜意识方式。'
    },
    culture: {
      chinese: '在中国传统文化中，梦见飞行常被视为吉祥之兆，预示着事业腾飞、地位提升。道教文化中，飞行象征着修炼得道、精神超脱。',
      western: '西方文化中，飞行梦与古希腊神话中的伊卡洛斯相关联，警示人类不要过度骄傲。也有认为飞行梦代表灵魂的超脱。',
      egyptian: '古埃及人认为飞行梦是灵魂离开身体的象征，与来世和重生有关。'
    },
    variations: {
      'easyFlight': { meaning: '轻松自如的飞行象征自信和掌控感', advice: '这是积极的信号，说明你近期状态良好' },
      'struggleToFly': { meaning: '费力却飞不起来反映自我限制感', advice: '可能感到自己的能力被束缚，需要释放潜能' },
      'suddenFall': { meaning: '飞行中突然下坠代表对失败的恐惧', advice: '注意不要给自己过大压力' },
      'controlledLanding': { meaning: '能控制的降落表示能够面对挑战', advice: '你具备处理困难情况的能力' }
    },
    cases: [
      {
        dreamer: '职场新人小王',
        description: '梦见自己像鸟儿一样在天空飞翔，俯瞰整个城市，心情愉悦。',
        interpretation: '这反映了小王对新环境的适应和对未来的憧憬。飞行象征着他渴望在职场中脱颖而出，获得认可。'
      },
      {
        dreamer: '创业者李总',
        description: '梦见自己飞行时突然失去动力，不断下坠，非常恐慌。',
        interpretation: '这反映了他对事业发展的担忧。下坠象征着对失败的恐惧，可能近期面临一些商业挑战。'
      }
    ]
  },
  
  chase: {
    id: 'chase',
    name: '追逐梦',
    icon: '🏃',
    color: '#ef4444',
    commonScenes: [
      '被不明生物追逐',
      '追逐某个人却追不上',
      '在迷宫中逃跑',
      '试图逃离危险场所',
      '被警察或权威追赶'
    ],
    psychology: {
      summary: '追逐梦是最普遍的噩梦类型之一，通常反映现实生活中正在逃避的问题或压力。',
      freudian: '弗洛伊德认为追逐梦反映了对被压抑欲望的恐惧，逃跑者可能代表潜意识中想要逃避的责任或冲动。',
      jungian: '荣格认为追逐者代表阴影（Shadow），是你性格中被否认的部分在梦中追击你。',
      modern: '现代心理学研究表明，追逐梦与日常压力和焦虑高度相关，是大脑处理威胁的一种方式。'
    },
    culture: {
      chinese: '中医认为追逐梦与肝脏功能有关，可能是身体发出的警示信号。',
      western: '西方民俗认为被追逐的梦预示即将遇到困难或敌人。',
      universal: '几乎所有文化中都有被追逐的梦境，说明这是人类共同的潜意识经验。'
    },
    variations: {
      'cantRun': { meaning: '跑不动象征被现实束缚', advice: '需要找到释放压力的方法' },
      'hideAndSeek': { meaning: '躲藏代表逃避策略', advice: '尝试正面面对问题' },
      'monsterChase': { meaning: '被怪物追象征未解决的恐惧', advice: '找出让你恐惧的根源' },
      'runningFast': { meaning: '跑得很快说明在逃避中', advice: '考虑是否应该停止逃避' }
    },
    cases: [
      {
        dreamer: '高三学生小陈',
        description: '每晚都梦见被一个黑影追赶，无论怎么跑都无法摆脱。',
        interpretation: '这反映了她对高考的焦虑。黑影代表考试压力，追赶表示她无法逃避的现实。'
      },
      {
        dreamer: '职场女性张女士',
        description: '梦见自己在逃跑时突然想起自己会飞，于是展翅高飞逃离了追逐者。',
        interpretation: '这是一个积极的转变，说明她找到了应对压力和逃避问题的方法。'
      }
    ]
  },
  
  falling: {
    id: 'falling',
    name: '坠落梦',
    icon: '⬇️',
    color: '#f59e0b',
    commonScenes: [
      '从高处坠落',
      '楼梯上滑落',
      '地面突然塌陷',
      '在梦中失重下坠',
      '掉入深渊或水中'
    ],
    psychology: {
      summary: '坠落梦通常与失控感、不安全感或对失败的恐惧相关，是最常见的醒来梦之一。',
      freudian: '弗洛伊德认为坠落梦与性压抑有关，可能象征对放下道德束缚的恐惧。',
      jungian: '荣格认为坠落代表自我的下降，是潜意识试图整合被忽视的人格部分。',
      modern: '研究表明坠落梦是大脑在睡眠中处理平衡信号时产生的，当身体放松时大脑会误判为坠落。'
    },
    culture: {
      chinese: '古代周公解梦认为梦见坠落主惊恐之事，可能有灾祸临头。但也有人说梦见坠落表示生活会改变。',
      western: '西方传统认为坠落梦象征道德堕落或社会地位的下降。',
      spiritual: '灵性观点认为坠落梦是灵魂觉醒的信号，代表放下旧有观念。'
    },
    variations: {
      'slowFall': { meaning: '缓慢下落代表被动地接受变化', advice: '学会主动把握人生方向' },
      'quickFall': { meaning: '快速坠落象征失控的感觉', advice: '注意生活中的平衡' },
      'safeLanding': { meaning: '安全落地代表能应对挑战', advice: '相信自己的能力' },
      'neverLand': { meaning: '永远落不到地代表不确定感', advice: '需要建立安全感' }
    },
    cases: [
      {
        dreamer: '新婚妻子小刘',
        description: '梦见自己从云端缓缓飘落，地面越来越近，却并不害怕。',
        interpretation: '这可能反映了她对新婚生活的不确定感，但她内心其实对变化保持开放态度。'
      },
      {
        dreamer: '公司中层管理者',
        description: '梦见在悬崖边失足，眼看就要坠落时被一只手拉住。',
        interpretation: '这暗示他在工作中感受到了危机，但有贵人在暗中帮助。'
      }
    ]
  },
  
  exam: {
    id: 'exam',
    name: '考试梦',
    icon: '📝',
    color: '#3b82f6',
    commonScenes: [
      '考试不会答题',
      '找不到考场',
      '错过考试时间',
      '考试迟到',
      '写了答案又被擦掉'
    ],
    psychology: {
      summary: '考试梦是最经典的成人焦虑梦之一，反映了对自己能力和表现的担忧。',
      freudian: '弗洛伊德认为考试梦是童年焦虑的延续，是对道德考验的潜意识恐惧。',
      jungian: '荣格认为考试代表人生的各种考验，梦中的焦虑反映了对自我价值的评估需求。',
      modern: '现代心理学研究显示，考试梦与工作压力、重大决策前的紧张情绪高度相关。'
    },
    culture: {
      chinese: '在中国教育文化背景下，考试梦特别普遍，因为考试是改变命运的重要途径。',
      western: '西方文化中的考试梦常与职业评估或道德考验相关。',
      universal: '考试作为人生考验的象征，在各种文化中都有相似的梦境表达。'
    },
    variations: {
      'noAnswer': { meaning: '不会答题象征能力质疑', advice: '给自己一些信心' },
      'late': { meaning: '迟到代表错过机会的恐惧', advice: '提前规划，避免拖延' },
      'forgot': { meaning: '忘记考试内容象征健忘或准备不足', advice: '做好充分准备' },
      'perfect': { meaning: '完美完成考试是积极的信号', advice: '你比自己想象的更有能力' }
    },
    cases: [
      {
        dreamer: '求职者小张',
        description: '梦见自己参加一场没有准备的考试，题目完全看不懂，急得满头大汗。',
        interpretation: '这反映了他对即将到来的面试的紧张。考试象征面试，题目象征即将面对的问题。'
      },
      {
        dreamer: '公司高管',
        description: '梦见自己回到高考考场，这次却能轻松答题。',
        interpretation: '这可能是他对过去压力的重新评估，表示他已经能够从容应对人生的考验。'
      }
    ]
  },
  
  death: {
    id: 'death',
    name: '死亡梦',
    icon: '💀',
    color: '#6b7280',
    commonScenes: [
      '梦见自己死亡',
      '梦见亲人去世',
      '参加葬礼',
      '看见幽灵或亡灵',
      '死而复生'
    ],
    psychology: {
      summary: '死亡梦实际上很少真正预示死亡，更多象征着结束、转变和新生。',
      freudian: '弗洛伊德认为死亡梦与被压抑的攻击性欲望有关，可能反映对某人的敌意。',
      jungian: '荣格将死亡梦视为最重要的转变象征，代表旧自我的死亡和新自我的诞生。',
      modern: '现代心理学认为死亡梦是大脑处理丧失、结束和重大变化的方式。'
    },
    culture: {
      chinese: '中国传统认为梦见死亡可能是凶兆，但梦见亲人死亡也可能意味着长寿。梦中的死亡常与重生意涵相关。',
      western: '西方文化中死亡梦常被视为灵魂更新的象征，类似于凤凰涅槃。',
      spiritual: '很多灵性传统认为死亡梦是灵魂成长的标志，代表正在超越旧的自我。'
    },
    variations: {
      'ownDeath': { meaning: '梦见自己死亡常象征重生', advice: '可能正在经历人生的重大转变' },
      'relativeDeath': { meaning: '梦见亲人死亡可能代表变化', advice: '注意与亲人的关系' },
      'peaceful': { meaning: '平静的死亡梦是积极的', advice: '接受变化是成长的一部分' },
      'violent': { meaning: '暴力的死亡梦可能反映愤怒', advice: '注意情绪管理' }
    },
    cases: [
      {
        dreamer: '创业者',
        description: '梦见自己站在悬崖边，然后纵身跳下，却在落地时化成了蝴蝶。',
        interpretation: '这是典型的死亡与重生象征，表示他正在经历事业的重大转型，旧的模式正在死去，新的可能正在诞生。'
      },
      {
        dreamer: '中年女性',
        description: '梦见去世多年的母亲在花园里微笑，看起来很安详。',
        interpretation: '这个梦通常不是凶兆，而是一种与逝去亲人建立连接的方式，反映了对母亲的思念和内心的治愈。'
      }
    ]
  },
  
  water: {
    id: 'water',
    name: '水相关梦',
    icon: '🌊',
    color: '#06b6d4',
    commonScenes: [
      '在水中游泳',
      '溺水',
      '河流湖泊大海',
      '洪水',
      '饮水或洗澡'
    ],
    psychology: {
      summary: '水是潜意识的经典象征，梦中的水通常代表情感、内心世界和无意识。',
      freudian: '弗洛伊德认为水梦与性和生育有关，水的流动象征生命能量的传递。',
      jungian: '荣格将水视为潜意识的直接象征，水的状态反映内心情感的流动。',
      modern: '现代研究表明，水梦与情绪状态高度相关，水的温度、清浊等都有心理意义。'
    },
    culture: {
      chinese: '周易中水代表智慧和危险。中国传统认为梦见清水是好兆头，浑水则需谨慎。',
      western: '古希腊哲学认为水是四大元素之一，代表净化和重生。',
      universal: '水作为生命之源，在所有文化中都具有重要的象征意义。'
    },
    variations: {
      'calmWater': { meaning: '平静的水面象征内心平静', advice: '当前状态良好' },
      'roughSea': { meaning: '波涛汹涌代表情绪波动', advice: '注意情绪管理' },
      'drowning': { meaning: '溺水代表被情绪淹没', advice: '需要找到情绪出口' },
      'cleanWater': { meaning: '清澈的水是好兆头', advice: '内心清明' }
    },
    cases: [
      {
        dreamer: '心理咨询师',
        description: '梦见自己潜入深海，看到各种奇异的生物，内心平静而好奇。',
        interpretation: '这反映了她对潜意识世界的开放态度。深海象征深层潜意识，奇异的生物代表未被发现的心理资源。'
      },
      {
        dreamer: '刚分手的年轻人',
        description: '梦见被洪水冲走，努力挣扎却无法上岸。',
        interpretation: '这反映了她被情绪淹没的感觉。分手带来的情感创伤太大，她需要时间和支持来处理这些感受。'
      }
    ]
  },
  
  house: {
    id: 'house',
    name: '房屋梦',
    icon: '🏠',
    color: '#84cc16',
    commonScenes: [
      '探索未知房间',
      '房屋倒塌',
      '搬家',
      '新房子',
      '找不到出口的房间'
    ],
    psychology: {
      summary: '房屋是自我的象征，不同的房间代表人格的不同面向。',
      freudian: '弗洛伊德认为房屋梦与身体意象相关，不同房间可能代表不同的身体部位。',
      jungian: '荣格将房屋视为自我的象征，房间代表人格的不同侧面，顶层代表精神，地下室代表阴影。',
      modern: '现代心理学认为房屋梦反映自我认知的不同方面，是探索自我的工具。'
    },
    culture: {
      chinese: '中国传统文化中房屋代表家庭和根基。梦见新房子象征新生活，倒塌则需注意健康。',
      western: '西方文化中房屋代表个人的心理状态和安全感的来源。',
      universal: '房屋作为人类最基本的生存空间，在梦中常被用来象征心理状态。'
    },
    variations: {
      'exploreRooms': { meaning: '探索新房间代表自我发现', advice: '继续探索未知的自己' },
      'houseCollapse': { meaning: '房屋倒塌象征自我崩溃', advice: '可能需要心理支持' },
      'bigHouse': { meaning: '大房子代表野心和抱负', advice: '你有远大的目标' },
      'oldHouse': { meaning: '老房子代表过去的自我', advice: '回顾过去，理解现在' }
    },
    cases: [
      {
        dreamer: '大学毕业生',
        description: '梦见自己在一座巨大的宫殿里迷路了，每个房间都通向另一个房间，永远走不到尽头。',
        interpretation: '这反映了她面对人生选择时的迷茫。宫殿象征无限的可能性，但也带来迷失感。'
      },
      {
        dreamer: '中年父亲',
        description: '梦见自己家的房子地下室突然涨水，他努力排水却无济于事。',
        interpretation: '这可能反映了他对家庭责任的担忧，地下室代表被忽视的情感领域，涨水表示情感压力在积累。'
      }
    ]
  },
  
  teeth: {
    id: 'teeth',
    name: '牙齿梦',
    icon: '🦷',
    color: '#f472b6',
    commonScenes: [
      '牙齿掉落',
      '牙齿碎裂',
      '牙齿变坏',
      '牙痛',
      '牙齿变多'
    ],
    psychology: {
      summary: '牙齿是力量和吸引力的象征，牙齿梦通常与自我形象、自信和沟通能力相关。',
      freudian: '弗洛伊德认为牙齿梦与性压抑有关，特别是阉割焦虑。但现代解释已超越这个观点。',
      jungian: '荣格认为牙齿梦与力量和控制感相关，牙齿掉落象征失去某种能力或信心。',
      modern: '现代研究表明牙齿梦与焦虑、自我形象问题高度相关，也可能反映对衰老的恐惧。'
    },
    culture: {
      chinese: '周公解梦认为梦见牙齿掉落主亲人离散，需注意家人健康。',
      western: '西方民俗认为牙齿梦预示亲友的死亡或自己的疾病。',
      universal: '几乎所有文化都有牙齿脱落的梦境，这是一个普遍的人类焦虑象征。'
    },
    variations: {
      'teethFall': { meaning: '牙齿掉落象征失去信心', advice: '注意自我形象问题' },
      'teethBreak': { meaning: '牙齿碎裂代表无力感', advice: '不要给自己太大压力' },
      'teethHealthy': { meaning: '牙齿健康代表自信', advice: '保持良好状态' },
      'pullTeeth': { meaning: '拔牙可能象征决定', advice: '考虑需要放弃什么' }
    },
    cases: [
      {
        dreamer: '即将演讲的教授',
        description: '梦见自己的牙齿一颗颗掉落，说话也变得含糊不清。',
        interpretation: '这反映了她对演讲的焦虑。牙齿象征表达能力和自信，掉落表示担心自己表现不好。'
      },
      {
        dreamer: '新妈妈',
        description: '梦见宝宝的牙齿一颗颗长出来，自己也跟着长出了新牙。',
        interpretation: '这是一个积极的梦，反映了她对母性和成长的接纳，牙齿象征新的力量和能力。'
      }
    ]
  },
  
  school: {
    id: 'school',
    name: '学校/班级梦',
    icon: '🏫',
    color: '#14b8a6',
    commonScenes: [
      '回到教室',
      '与同学相处',
      '学校食堂',
      '操场',
      '考试'
    ],
    psychology: {
      summary: '学校是学习和成长的环境，学校梦通常反映对过去经历的反刍或对未来的准备。',
      freudian: '弗洛伊德认为学校梦与童年记忆和未解决的学校相关情绪有关。',
      jungian: '荣格认为学校代表个人成长的舞台，梦中的场景反映不同阶段的自我发展。',
      modern: '现代研究表明学校梦与职业发展、人际关系和自我实现的需求相关。'
    },
    culture: {
      chinese: '中国有深厚的学校文化背景，学校梦可能反映对学业成就的期望或压力的回归。',
      western: '西方文化中学校梦常与职业培训和发展相关。',
      universal: '学校作为社会化的重要场所，在梦中常被用来象征学习和成长。'
    },
    variations: {
      'returnToSchool': { meaning: '回到学校代表想重温过去', advice: '怀念是正常的，但也要向前看' },
      'classmate': { meaning: '梦见同学代表特定关系', advice: '反思与同学相关的人际关系' },
      'newClass': { meaning: '新班级代表新的开始', advice: '准备好迎接新挑战' },
      'teacher': { meaning: '梦见老师代表权威人物', advice: '注意与权威的互动' }
    },
    cases: [
      {
        dreamer: '职场新人',
        description: '反复梦见自己回到高中教室，但教室里的同学都是现在的同事。',
        interpretation: '这反映了她在新环境中寻找归属感的需要，将同事投射为同学，表示希望在职场中建立类似学校友谊的关系。'
      },
      {
        dreamer: '企业管理者',
        description: '梦见自己在学校运动会上跑步，但总是跑不快，旁边有人在嘲笑。',
        interpretation: '这反映了他对公众形象和评价的敏感。运动会的竞争环境放大了他对被评判的恐惧。'
      }
    ]
  },
  
  animal: {
    id: 'animal',
    name: '动物梦',
    icon: '🦁',
    color: '#a855f7',
    commonScenes: [
      '被动物追逐',
      '与动物互动',
      '动物变形',
      '珍稀动物',
      '昆虫'
    ],
    psychology: {
      summary: '动物在梦中代表本能、情感和与自然的连接。不同动物有不同的象征意义。',
      freudian: '弗洛伊德认为动物梦与被压抑的本能欲望相关，动物代表低层次的需求。',
      jungian: '荣格将动物视为本能的象征，每个动物都代表不同的心理能量或生存智慧。',
      modern: '现代心理学认为动物梦反映了我们与自然本能的连接程度，以及被压抑的情感需求。'
    },
    culture: {
      chinese: '中国有丰富的动物图腾文化，不同动物有不同寓意：龙象征权力、龟象征长寿、狐狸象征迷惑等。',
      western: '西方动物象征学也有深厚传统，如狼代表野性、蛇代表智慧或诱惑、蝴蝶代表灵魂。',
      tribal: '许多部落文化认为动物是灵魂的使者，梦中的动物有特殊的指导意义。'
    },
    variations: {
      'domestic': { meaning: '家养动物代表被驯化的本能', advice: '注意被压抑的需求' },
      'wild': { meaning: '野生动物代表原始本能', advice: '可能有未被开发的潜能' },
      'friendly': { meaning: '友好的动物代表和谐', advice: '与本能和平共处' },
      'attack': { meaning: '动物攻击代表本能反抗', advice: '注意内在的冲突' }
    },
    cases: [
      {
        dreamer: 'IT工程师',
        description: '梦见自己变成一只鹰，在天空中翱翔，俯瞰大地。',
        interpretation: '这反映了他渴望突破现有的局限，获得更广阔的视野。鹰象征自由和高远的志向。'
      },
      {
        dreamer: '家庭主妇',
        description: '梦见家里出现一窝蛇，她很害怕但蛇并没有伤害她。',
        interpretation: '蛇可能代表她生活中被忽视的某些方面，或者深层的情感。这个梦提醒她需要正视被回避的问题。'
      }
    ]
  }
}

/**
 * 获取所有梦境类型
 * @returns {Array}
 */
export function getAllDreamTypes() {
  return Object.values(dreamTypes)
}

/**
 * 根据ID获取梦境类型
 * @param {string} id 
 * @returns {Object|null}
 */
export function getDreamTypeById(id) {
  return dreamTypes[id] || null
}

/**
 * 根据关键词匹配梦境类型
 * @param {string} text 
 * @returns {Array}
 */
export function matchDreamTypes(text) {
  if (!text) return []
  
  const textLower = text.toLowerCase()
  const matched = []
  
  for (const type of Object.values(dreamTypes)) {
    for (const scene of type.commonScenes) {
      if (textLower.includes(scene.replace(/[^\w\u4e00-\u9fa5]/g, ''))) {
        matched.push(type)
        break
      }
    }
  }
  
  return matched
}

/**
 * 获取梦境类型统计
 * @param {Array} dreams 
 * @returns {Object}
 */
export function getDreamTypeStatistics(dreams) {
  const stats = {}
  
  dreams.forEach(dream => {
    const matchedTypes = matchDreamTypes(dream.dream)
    matchedTypes.forEach(type => {
      stats[type.id] = (stats[type.id] || 0) + 1
    })
  })
  
  return Object.entries(stats).map(([id, count]) => ({
    ...getDreamTypeById(id),
    count
  })).sort((a, b) => b.count - a.count)
}

/**
 * 获取梦境类型的心理学知识
 * @param {string} typeId 
 * @returns {Object}
 */
export function getPsychologyKnowledge(typeId) {
  const type = getDreamTypeById(typeId)
  if (!type) return null
  
  return {
    summary: type.psychology.summary,
    freudian: type.psychology.freudian,
    jungian: type.psychology.jungian,
    modern: type.psychology.modern
  }
}

/**
 * 获取梦境类型的文化含义
 * @param {string} typeId 
 * @returns {Object}
 */
export function getCulturalMeaning(typeId) {
  const type = getDreamTypeById(typeId)
  if (!type) return null
  
  return type.culture
}

/**
 * 韦特系塔罗 78 张：大阿卡纳全文 + 小阿卡纳按牌组/点数生成释义
 * 牌面图：searge/tarot（Rider–Waite 系），经 jsDelivr 分发
 */
(function () {
  window.TAROT_IMAGE_BASE = 'https://cdn.jsdelivr.net/gh/searge/tarot@master/assets/img/big';
  window.TAROT_BACK_IMAGE = 'https://cdn.jsdelivr.net/gh/searge/tarot@master/assets/img/cover.jpg';
  const majors = [
    { id: 0, key: 'fool', name: '愚者', en: 'The Fool', upright: '新的开始、纯真、冒险精神、信任生命流程。适合踏出舒适圈，以开放心态尝试。', reversed: '鲁莽、逃避责任、过于天真或犹豫不决。建议先厘清风险再行动，避免冲动承诺。' },
    { id: 1, key: 'magician', name: '魔术师', en: 'The Magician', upright: '意志力、资源整合、把想法化为行动。你拥有达成目标所需的工具与专注力。', reversed: '操控、才能误用、计划不周或缺乏真诚。警惕空口承诺与自我欺骗。' },
    { id: 2, key: 'high_priestess', name: '女祭司', en: 'The High Priestess', upright: '直觉、内在智慧、静观其变。答案在潜意识与静默中，不必急于对外证明。', reversed: '压抑直觉、秘密、情绪疏离。可能忽略内心声音或陷入无谓猜疑。' },
    { id: 3, key: 'empress', name: '皇后', en: 'The Empress', upright: '丰盛、滋养、创造力与感官愉悦。关系与计划中宜培养、呵护，让事物自然生长。', reversed: '依赖、过度保护、创意受阻或物质焦虑。需平衡给予与自我照顾。' },
    { id: 4, key: 'emperor', name: '皇帝', en: 'The Emperor', upright: '结构、权威、边界与长期规划。以理性与纪律建立稳定，适合订规则与承担责任。', reversed: '专制、僵化、控制欲或逃避领导责任。检视是否过于死板或相反过于松散。' },
    { id: 5, key: 'hierophant', name: '教皇', en: 'The Hierophant', upright: '传统、学习、导师与信念体系。适合向经验者请教，或在既定框架内寻求意义。', reversed: '反叛常规、教条束缚、形式主义。可能需要走出他人期待，找到自己的真理。' },
    { id: 6, key: 'lovers', name: '恋人', en: 'The Lovers', upright: '价值观一致的选择、亲密关系、结盟。重大决定宜对齐内心真正重视的事物。', reversed: '价值观冲突、不和谐、逃避选择。关系或合作中可能有未说清的分歧。' },
    { id: 7, key: 'chariot', name: '战车', en: 'The Chariot', upright: '意志力、胜利、克服对立向前。目标明确时，以自律统合内在冲突即可推进。', reversed: '失控、方向混乱、攻击性或半途而废。先减速厘清优先级再冲。' },
    { id: 8, key: 'strength', name: '力量', en: 'Strength', upright: '内在勇气、耐心与温柔的力量。以同理与自制驯服恐惧，而非暴力压制。', reversed: '自我怀疑、情绪爆发、无力感。重新连接自我价值与身体感受。' },
    { id: 9, key: 'hermit', name: '隐士', en: 'The Hermit', upright: '内省、独处、寻求真理。暂时抽离喧嚣，用时间与距离看清下一步。', reversed: '孤立、逃避人群、闭门造车。注意别用「修行」包装逃避责任。' },
    { id: 10, key: 'wheel', name: '命运之轮', en: 'Wheel of Fortune', upright: '转折、机运、周期更迭。外在环境在变，顺势而为比硬扛更省力。', reversed: '逆境、抗拒改变、坏运气感。往往是周期低点，坚持与调整策略会过去。' },
    { id: 11, key: 'justice', name: '正义', en: 'Justice', upright: '公平、因果、清晰决策。依事实与原则行事，承担自己选择的结果。', reversed: '不公、偏见、推卸责任或法律纠纷。检视是否双重标准或回避真相。' },
    { id: 12, key: 'hanged_man', name: '倒吊人', en: 'The Hanged Man', upright: '暂停、视角转换、自愿牺牲换取领悟。停一下反而能看见原先忽略的答案。', reversed: '僵持、无谓牺牲、拖延。区分有意义的等待与单纯卡住。' },
    { id: 13, key: 'death', name: '死神', en: 'Death', upright: '结束与转化、放下旧阶段。不是字面死亡，而是必经的告别带来新生空间。', reversed: '抗拒结束、停滞、恐惧改变。紧抓已腐坏的事物只会延长痛苦。' },
    { id: 14, key: 'temperance', name: '节制', en: 'Temperance', upright: '调和、中庸、长期疗愈。整合对立面，耐心实验直到找到可持续的节奏。', reversed: '失衡、极端、成瘾或急躁。生活某方面可能失比例，需重新配平。' },
    { id: 15, key: 'devil', name: '恶魔', en: 'The Devil', upright: '束缚、欲望、成瘾与依附。看见「不自由」往往来自自我设限与习惯。', reversed: '觉醒、挣脱枷锁、直面阴影。有机会打破有害模式，取回选择权。' },
    { id: 16, key: 'tower', name: '高塔', en: 'The Tower', upright: '突变、真相揭露、旧结构崩塌。震撼但可清除隐患，重建更诚实的基础。', reversed: '勉强拖延崩盘、内在危机、恐惧面对真相。小修小补可能只推迟必要改变。' },
    { id: 17, key: 'star', name: '星星', en: 'The Star', upright: '希望、疗愈、灵性指引。经历动荡后重新相信未来，循序渐进恢复信心。', reversed: '失望、悲观、失去信念。希望仍在，但需要先承认疲惫与悲伤。' },
    { id: 18, key: 'moon', name: '月亮', en: 'The Moon', upright: '不安、潜意识、幻象与直觉讯息。讯息模糊时宜慢决策，多观察梦境与情绪。', reversed: '恐惧消退、真相渐明、走出迷惑。混乱减轻，可逐步厘清事实。' },
    { id: 19, key: 'sun', name: '太阳', en: 'The Sun', upright: '清晰、喜悦、活力与成功。事情趋向明朗，适合展现真实自我与庆祝小胜利。', reversed: '暂时的低落、过度乐观后的落差。整体仍偏正面，调整期望即可。' },
    { id: 20, key: 'judgement', name: '审判', en: 'Judgement', upright: '觉醒、复盘、召唤与赦免。听见生命的「第二机会」，愿意升级版本的你。', reversed: '自我批判、逃避召唤、无法原谅。放下苛责才能承接新阶段。' },
    { id: 21, key: 'world', name: '世界', en: 'The World', upright: '完成、整合、圆满与旅程告一段落。适合收尾、庆祝成就并准备下一循环。', reversed: '未完成、差一步、停滞在终点前。检查还有什么未整合的经验。' }
  ];

  const suits = [
    { key: 'wands', name: '权杖', en: 'Wands', theme: '行动、热情、事业与创造' },
    { key: 'cups', name: '圣杯', en: 'Cups', theme: '情感、关系、直觉与内在感受' },
    { key: 'swords', name: '宝剑', en: 'Swords', theme: '思想、沟通、冲突与决定' },
    { key: 'pentacles', name: '星币', en: 'Pentacles', theme: '物质、工作、金钱与身体' }
  ];

  const ranks = [
    { n: 1, label: '王牌', en: 'Ace' },
    { n: 2, label: '二', en: 'Two' },
    { n: 3, label: '三', en: 'Three' },
    { n: 4, label: '四', en: 'Four' },
    { n: 5, label: '五', en: 'Five' },
    { n: 6, label: '六', en: 'Six' },
    { n: 7, label: '七', en: 'Seven' },
    { n: 8, label: '八', en: 'Eight' },
    { n: 9, label: '九', en: 'Nine' },
    { n: 10, label: '十', en: 'Ten' },
    { n: 11, label: '侍从', en: 'Page', court: true },
    { n: 12, label: '骑士', en: 'Knight', court: true },
    { n: 13, label: '王后', en: 'Queen', court: true },
    { n: 14, label: '国王', en: 'King', court: true }
  ];

  const numberUpright = {
    wands: ['新灵感与行动契机', '计划与平衡', '远见与探索', '庆祝与稳定', '竞争与冲突', '胜利与认可', '防御与坚持', '快速进展', '韧性与最后坚持', '负担与完成阶段'],
    cups: ['情感新开端', '联结与吸引', '庆祝与友谊', '沉思与抽离', '失落与遗憾', '怀旧与童真', '选择与幻想', '离去与放下', '满足与独处', '家庭与情感圆满'],
    swords: ['清晰与真相', '两难与僵持', '心痛与疗愈', '休息与撤退', '失败与公开冲突', '过渡与离开', '欺骗与自我策略', '束缚与困境', '焦虑与失眠', '结束与解脱'],
    pentacles: ['新机会与种子', '勉力兼顾与权衡', '协作与技艺', '保守与占有', '匮乏与焦虑', '分享与慈善', '评估与等待', '精进与学徒期', '自给自足', '传承与圆满']
  };
  const numberReversed = {
    wands: ['冲动或延迟行动', '优柔寡断', '鲁莽出发', '沉闷或过度享乐', '回避冲突', '骄傲遇挫', '僵化防御', '失控节奏', '固执耗尽', '不堪重负'],
    cups: ['情感封闭', '不平衡关系', '过度社交', '沉溺幻想', '无法释怀', '活在过去', '逃避选择', '难以割舍', '依赖与空虚', '家庭张力'],
    swords: ['混乱讯息', '僵局恶化', '压抑伤痛', '无法休息', '内伤或暗斗', '困在过渡期', '自欺或泄密', '自我设限', '噩梦减轻或持续内耗', '拖延结束'],
    pentacles: ['错失机会', '财务失衡', '团队不合', '吝啬或挥霍', '财务改善或更焦虑', '条件式给予', '错误投资', '半途而废', '过度独立', '短视完结']
  };

  const courtUpright = {
    wands: ['热情学习新技能', '冲动追求目标', '自信领导与温暖', '远见与创业精神'],
    cups: ['直觉讯息', '浪漫追求者', '关怀与情绪稳定', '情绪成熟与包容'],
    swords: ['好奇与刺探', '果断甚至尖锐', '独立与清晰边界', '理性权威'],
    pentacles: ['务实学习', '勤奋执行', '滋养资源', '稳健经营与责任']
  };
  const courtReversed = {
    wands: ['三分钟热度', '鲁莽或虎头蛇尾', '专横或缺乏安全感', '独裁或冲动决策'],
    cups: ['情绪化不成熟的讯息', '承诺恐惧或幻想', '情绪操控', '冷漠或压抑'],
    swords: ['流言或恶意', '冲动伤人', '冷酷疏离', '滥用理性'],
    pentacles: ['懒散或投机', '拖延或过劳', '物质焦虑', '僵化控制']
  };

  let id = 22;
  const minors = [];
  for (const s of suits) {
    for (const r of ranks) {
      let upright, reversed;
      if (r.court) {
        const ci = r.n - 11;
        upright = `${s.name}${r.label}：${s.theme}。${courtUpright[s.key][ci]}`;
        reversed = `${s.name}${r.label}（逆位）：${courtReversed[s.key][ci]}`;
      } else {
        const idx = r.n - 1;
        upright = `${s.name}${r.label}：${numberUpright[s.key][idx]}；与${s.theme}相关。`;
        reversed = `${s.name}${r.label}（逆位）：${numberReversed[s.key][idx]}。`;
      }
      const enSuit = { wands: 'Wands', cups: 'Cups', swords: 'Swords', pentacles: 'Pentacles' }[s.key];
      const suitFile = { wands: 'wands', cups: 'cups', swords: 'swords', pentacles: 'pents' }[s.key];
      const image = `${suitFile}${String(r.n).padStart(2, '0')}.jpg`;
      minors.push({
        id: id++,
        key: `${s.key}_${r.n}`,
        name: `${s.name}${r.label}`,
        en: `${r.en} of ${enSuit}`,
        upright,
        reversed,
        suit: s.name,
        rank: r.label,
        image
      });
    }
  }

  window.TAROT_DECK = majors
    .map((m) => ({
      ...m,
      arcana: 'major',
      suit: null,
      rank: null,
      image: `maj${String(m.id).padStart(2, '0')}.jpg`
    }))
    .concat(minors.map((m) => ({ ...m, arcana: 'minor' })));
})();

export interface Person {
  slug: string;
  name: string;
  role: string;
  period: string;
  summary: string;
  status: 'ready' | 'collecting';
  photo?: string;
  readingLabel?: string;
}

export const people: Person[] = [
  {
    slug: 'zhu-chuan',
    name: '朱川',
    role: '暨南大学国际金融系1981级 · “尊师节”倡议发起人',
    period: '1983—1985',
    summary:
      '一篇《民族中兴一条路——谈“尊师节”》的演讲拉开序幕：查资料、做调查、成立促进会、骑车北上，三年间把“尊师节”从暨南园一路喊进了中南海。',
    status: 'ready',
    photo: '/archive/141-1.jpg',
  },
  {
    slug: 'chen-ruijun',
    name: '陈锐军',
    role: '暨南大学中文系1982级 · 学生通讯社宣传组长、倡议书执笔人',
    period: '1984',
    summary:
      '“要是没有那股子热情，就没有这份倡议书。”蜡版油印几千份倡议书、在列车广播室宣传尊师的青年，日后把这段岁月写成《从尊师节到教师节》。',
    status: 'ready',
    photo: '/archive/089-1.jpg',
  },
  {
    slug: 'meng-yasen',
    name: '蒙雅森',
    role: '时任暨南大学校团委书记 · 倡议活动的组织者与见证人',
    period: '1983—1985',
    summary: '从演讲、调查到北上宣传，回忆学校怎样支持学生的倡议与奔走。',
    status: 'ready',
    readingLabel: '阅读报道讲述',
  },
  {
    slug: 'liu-licai',
    name: '刘立才',
    role: '暨南大学中文系1980级 · 5·20座谈会主持人',
    period: '1983—1984',
    summary: '临时受命主持两百人座谈会，至今仍为《暨南铁骑》一书的编纂奔走。',
    status: 'ready',
    readingLabel: '阅读访谈整理稿',
  },
  {
    slug: 'bu-qun',
    name: '卜群',
    role: '暨南大学医学院1982级 · 学生通讯社社长、促进会中流砥柱',
    period: '1983—1984',
    summary: '学生通讯社与北上宣传的骨干。现有内容来自报道及其他亲历者回忆，录音原件尚未收录。',
    status: 'ready',
    readingLabel: '阅读相关回忆与报道',
  },
  {
    slug: 'li-shiyun',
    name: '李世云',
    role: '时任暨南大学社团联合会秘书长',
    period: '1983—1985',
    summary: '“图书馆二楼的庆功会上，很多同学激动得泣不成声。”——《难忘九月》作者。',
    status: 'ready',
    readingLabel: '阅读访谈主题整理',
  },
  {
    slug: 'he-long',
    name: '何龙',
    role: '暨南大学中文系1981级 · 尊师节相关报告文学作者',
    period: '1983—1985',
    summary: '从老师改变人生的经历，到评审演讲、采访亲历者和撰写报告文学，记录倡议活动的来龙去脉。',
    status: 'ready',
    readingLabel: '阅读访谈整理稿',
  },
  {
    slug: 'li-lin',
    name: '李琳',
    role: '暨南大学中文系1980级 · 学生会学习部成员',
    period: '1983—1985',
    summary: '从饶芃子的课堂和朱川的预演中，思考演讲的内容与表达，回忆倡议发端时的校园细节。',
    status: 'ready',
    readingLabel: '阅读回忆文章',
  },
];

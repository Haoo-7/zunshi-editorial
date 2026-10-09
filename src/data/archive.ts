import collection from './collection.json';

export interface ArchivePage {
  file: string;
  label: string;
  sourceFile?: string;
}

export interface ArchiveItem {
  file: string; // public/archive 下文件名
  id: string; // 档案编号（朱川提供资料按编号整理）
  title: string;
  caption: string;
  stage: 'prepare' | 'north' | 'beijing' | 'after' | 'supplement';
  storySlug?: string; // 对应历史主线节点 slug（src/data/timeline.ts），照片墙弹窗据此提供“回到历史主线”链接
  pages?: ArchivePage[];
  source?: string;
  note?: string;
  key?: string;
}

export const stageNames: Record<ArchiveItem['stage'], string> = {
  prepare: '准备阶段',
  north: '北上途中',
  beijing: '在北京',
  after: '回响与纪念',
  supplement: '补充实物',
};

export const archiveItems: ArchiveItem[] = [
  {
    file: '059-1.jpg', id: '#059',
    title: '1984年5月20日尊师节倡议活动请柬',
    caption: '促进会向全国发出“树尊师之风，立尊师之节”倡议的首次公开活动请柬。',
    stage: 'prepare',
    storySlug: 'festival-520',
  },
  {
    file: '078.jpg', id: '#078',
    title: '全国首次尊师节活动合影',
    caption: '1984年5月20日，暨大学生在校园举办全国首次尊师节活动，约两百名师生参加。',
    stage: 'prepare',
    storySlug: 'festival-520',
  },
  {
    file: '088-8.jpg', id: '#088',
    title: '5·20 活动老师签到及题词簿（之一）',
    caption: '应邀出席的大学与中小学教师签名、题词留念。',
    stage: 'prepare',
    storySlug: 'festival-520',
  },
  {
    file: '089-1.jpg', id: '#089',
    title: '《树尊师之风，立尊师之节》倡议书手稿',
    caption: '陈锐军执笔的倡议书手稿及审批批注，后由《光明日报》1984年12月10日头版刊出。',
    stage: 'prepare',
    storySlug: 'guangming',
  },
  {
    file: '090-1.jpg', id: '#090',
    title: '致《光明日报》总编杜导正的信稿',
    caption: '促进会致《光明日报》总编辑杜导正的信件手稿副本。',
    stage: 'prepare',
    storySlug: 'guangming',
  },
  {
    file: '108.jpg', id: '#108',
    title: '刘立才建议活动命名的便条',
    caption: '中文系80级刘立才致朱川短信，建议将活动命名为“尊师节倡议活动”。',
    stage: 'prepare',
    storySlug: 'alliance',
  },
  {
    file: '111.jpg', id: '#111',
    title: '为筹经费的自愿献血倡议书',
    caption: '筹备5·20活动经费无着，朱川、卜群、卢军、张志毅、左青枫等同学写下自愿献血倡议书。后因学校支持未成行。',
    stage: 'prepare',
    storySlug: 'alliance',
  },
  {
    file: '113.jpg', id: '#113',
    title: '在读大学生支持设立尊师节的来信',
    caption: '倡议发出后，各高校在读大学生纷纷来信响应。',
    stage: 'after',
    storySlug: 'alliance',
  },
  {
    file: '115.jpg', id: '#115',
    title: '华南工学院学生会的响应回信',
    caption: '1984年5月，华南工学院学生会致信响应设立尊师节的倡议。',
    stage: 'prepare',
    storySlug: 'alliance',
  },
  {
    file: '117-1.jpg', id: '#117',
    title: '两款尊师节社会调查表',
    caption: '分别于1984年1月、2月设计的《在我国设立尊师节》社会调查表。',
    stage: 'prepare',
    storySlug: 'alliance',
  },
  {
    file: '045-1.jpg', id: '#045',
    title: '安徽师范大学学生会的回信与调查表',
    caption: '1984年6月10日，安徽师大5200名学生响应倡议，并建议节日定在4月4日或9月10日。',
    stage: 'after',
    storySlug: 'alliance',
  },
  {
    file: '055-1.jpg', id: '#055',
    title: '王越给朱川、卜群的信',
    caption: '暨大退休副校长、广东省政协副主席王越，为促进会引荐了《光明日报》总编辑。',
    stage: 'prepare',
    storySlug: 'guangming',
  },
  {
    file: '057-1.jpg', id: '#057',
    title: '李燕杰的回信与调查表',
    caption: '1984年6月，北师大副教授李燕杰致信支持尊师节倡议，并附填写的调查表。',
    stage: 'after',
    storySlug: 'alliance',
  },
  {
    file: '083-2.jpg', id: '#083',
    title: '李燕杰访欧前夕的预祝信',
    caption: '1984年11月，李燕杰在访问欧洲前夕致信朱川、卜群等预祝。“你们千万不要泄气”，是他对北上学生说过的话。',
    stage: 'after',
    storySlug: 'beijing',
  },
  {
    file: '086-1.jpg', id: '#086',
    title: '北上宣传队意外保险保费收据',
    caption: '1984年7月18日，促进会为北上宣传队员购买团体意外保险的凭证。',
    stage: 'north',
    storySlug: 'cycling',
  },
  {
    file: '087-1.jpg', id: '#087',
    title: '北上宣传队部分住宿费收据',
    caption: '途经北师大、朝阳师范、河南日报社等地的住宿凭证。学生为省钱住过防空洞改造的招待所。',
    stage: 'north',
    storySlug: 'cycling',
  },
  {
    file: '118.jpg', id: '#118',
    title: '刘海山出发前夕写的字条',
    caption: '1984年7月，促进会副会长刘海山因病未能随队成行，出发前夕写下的字条。',
    stage: 'north',
    storySlug: 'cycling',
  },
  {
    file: '122-1-1.jpg', id: '#122-1',
    title: '骑行规划草图',
    caption: '北上宣传队骑行规划草图，标注分段里程与速度记录。',
    stage: 'north',
    storySlug: 'cycling',
  },
  {
    file: '129.jpg', id: '#129',
    title: '北上宣传及社会调查计划',
    caption: '骑行北上宣传的人员分工、路线与时间安排手稿。',
    stage: 'north',
    storySlug: 'cycling',
  },
  {
    file: '131.jpg', id: '#131',
    title: '出发前准备清单',
    caption: '1984年7月，出发前列出的争取相关部门和领导支持配合的联络清单。',
    stage: 'north',
    storySlug: 'cycling',
  },
  {
    file: '091-104.jpg', id: '#091–#104',
    title: '北上宣传队部分火车票',
    caption: '前站与后勤队员的部分火车票（广州—安阳—北京—上海等区间）。',
    stage: 'north',
    storySlug: 'cycling',
  },
  {
    file: '079.jpg', id: '#079',
    title: '湖南株洲市民的呼应信',
    caption: '1984年暑期，北上骑行宣传期间，湖南株洲市民写给倡议组的呼应信。',
    stage: 'north',
    storySlug: 'cycling',
  },
  {
    file: '119-1.jpg', id: '#119',
    title: '北大谢韬8月2日来信',
    caption: '北大物理系81级谢韬负责为北上队在北京搭桥铺路，信中专列了联络方案。',
    stage: 'beijing',
    storySlug: 'beijing',
  },
  {
    file: '120-1.jpg', id: '#120',
    title: '谢韬8月9日来信及京内联络导图',
    caption: '谢韬整理的在京相关单位与人员联络框架，并附言“北京一战，事关重大”。',
    stage: 'beijing',
    storySlug: 'beijing',
  },
  {
    file: '121-1.jpg', id: '#121',
    title: '卜群致周谷城教授信稿',
    caption: '卜群代表尊师节促进会恳请周谷城教授支持的信稿。',
    stage: 'beijing',
    storySlug: 'beijing',
  },
  {
    file: '124.jpg', id: '#124',
    title: '李云扬副校长的介绍信',
    caption: '1984年7月3日，刚退休的暨大副校长李云扬为北上宣传队亲笔写给老朋友伯华的介绍信。',
    stage: 'beijing',
    storySlug: 'beijing',
  },
  {
    file: '130-1.jpg', id: '#130',
    title: '卜群复函《教师报》',
    caption: '卜群代表促进会复函《教师报》，共商促成“教师节”的联合行动方案。',
    stage: 'beijing',
    storySlug: 'beijing',
  },
  {
    file: '106-1.jpg', id: '#106 / #107',
    title: '致全国一千三百万教师的新年献词底稿',
    caption: '1984年底，促进会致全国1300万人民教师的新年献词底稿之一。',
    stage: 'after',
    storySlug: 'guangming',
  },
  {
    file: '107-1.jpg', id: '#107',
    title: '新年献词另一版本底稿',
    caption: '新年献词的另一版本手稿，后由《光明日报》1984年12月29日头版刊出。',
    stage: 'after',
    storySlug: 'guangming',
  },
  {
    file: '134-1.jpg', id: '#134',
    title: '《羊城晚报》1984年7月18日头版',
    caption: '报道暨大联合广州多所大学学生北上宣传尊师敬道、倡议建立“尊师节”。',
    stage: 'after',
    storySlug: 'cycling',
  },
  {
    file: '135-1.jpg', id: '#135',
    title: '《广州日报》1984年10月12日报道',
    caption: '《国将兴必尊师——尊师节促进会北上调查队活动散记》。',
    stage: 'after',
    storySlug: 'cycling',
  },
  {
    file: '136-1.jpg', id: '#136',
    title: '《暨南大学》校刊“教师节专刊”',
    caption: '1985年9月10日出版，梁灵光校长在庆祝大会致词中点名表扬朱川、卜群等同学。',
    stage: 'after',
    storySlug: 'first-teachers-day',
  },
  {
    file: '136-2.jpg', id: '#136',
    title: '“教师节专刊”内页',
    caption: '校刊专刊对倡议尊师节历程的整版记载。',
    stage: 'after',
    storySlug: 'first-teachers-day',
  },
  {
    file: '139-1.jpg', id: '#139',
    title: '《光明日报》1984年12月10日头版（一）',
    caption: '头版报道暨南大学学生开展尊师活动、倡议建立尊师节。',
    stage: 'after',
    storySlug: 'guangming',
  },
  {
    file: '139-2.jpg', id: '#139',
    title: '《光明日报》1984年12月10日头版（二）',
    caption: '同日刊登的倡议书全文《树尊师之风，立尊师之节》。',
    stage: 'after',
    storySlug: 'guangming',
  },
  {
    file: '140-1.jpg', id: '#140',
    title: '《光明日报》1984年12月29日头版（一）',
    caption: '刊登《为在全国各地建立尊师节再次呼吁》——新年献给全国一千三百万人民教师。',
    stage: 'after',
    storySlug: 'guangming',
  },
  {
    file: '141-1.jpg', id: '#141',
    title: '《南方日报》1985年1月18日报道',
    caption: '人物通讯《调皮生组织尊师促进会》，讲述发起人朱川的故事。',
    stage: 'after',
    storySlug: 'first-teachers-day',
  },
  {
    file: '142-1.jpg', id: '#142',
    title: '《南方日报》2004年9月8日回顾报道',
    caption: '二十年前，5名暨大学生骑自行车北上跋涉6000公里倡导“尊师节”。',
    stage: 'after',
    storySlug: 'echo',
  },
];

export const supplements: ArchiveItem[] = [
  {
    file: 'sup-4-1.jpg', id: '补充·实物',
    title: '1980年广州市专用粮票（贰市两）',
    caption: '八十年代初南下求学与北上宣传时期保留下来的票证实物。',
    stage: 'supplement',
  },
  {
    file: 'sup-4-2.jpg', id: '补充·实物',
    title: '朱川的暨南大学学生证',
    caption: '经济学院国际金融专业1981级学生证，注册号8110404，发证于1981年9月。',
    stage: 'supplement',
  },
  {
    file: 'sup-6-1.jpg', id: '补充·照片',
    title: '5·20 尊师活动会场',
    caption: '1984年5月20日尊师节倡议与联谊活动现场，彩带、黑板报与发言中的同学。',
    stage: 'supplement',
    storySlug: 'festival-520',
  },
  {
    file: 'sup-7-1.jpg', id: '补充·照片',
    title: '佩戴大红花的老师们',
    caption: '联谊会上，应邀出席的老师们胸前佩戴学生亲手制作的大红花。',
    stage: 'supplement',
    storySlug: 'festival-520',
  },
  {
    file: 'sup-7-4.jpg', id: '补充·照片',
    title: '座谈会上的交流',
    caption: '宣传途中，队员们翻看倡议书底稿，与与会代表交流。',
    stage: 'supplement',
    storySlug: 'cycling',
  },
  {
    file: 'sup-10.jpg', id: '补充·照片',
    title: '北上途中与前辈合影',
    caption: '宣传队抵京后拜访教育界前辈的合影。',
    stage: 'supplement',
    storySlug: 'beijing',
  },
  {
    file: 'sup-11.jpg', id: '补充·照片',
    title: '宣传队队员合影',
    caption: '林荫道前的队员合影，左侧队员身穿安阳市自行车二厂赞助的宣传衫。',
    stage: 'supplement',
    storySlug: 'cycling',
  },
  {
    file: 'sup-12.jpg', id: '补充·照片',
    title: '正装合影',
    caption: '倡议活动参与者留下的珍贵合影。',
    stage: 'supplement',
  },
];

const reviewedGroups = Object.values(collection) as ArchiveItem[];
const originalItems = [...archiveItems, ...supplements];

function collectionKey(file: string): string {
  if (file.startsWith('sup-4-')) return file.replace('.jpg', '');
  if (file.startsWith('sup-')) return file.split('-').slice(0, 2).join('-').replace('.jpg', '');
  if (file.startsWith('122-')) return file.split('-').slice(0, 2).join('-');
  return file.slice(0, 3);
}

// Keep the existing historical text and stable image entry points. Related
// facsimiles are attached once, to the first existing entry in each group.
const attachedKeys = new Set<string>();
export const allArchiveItems: ArchiveItem[] = originalItems.map((item) => {
  const key = collectionKey(item.file);
  const group = reviewedGroups.find((entry) => entry.key === key);
  const isFirst = !attachedKeys.has(key);
  attachedKeys.add(key);
  const pages = group?.pages || [{ file: item.file, label: item.title }];
  const cover = pages.find((page) => page.file === item.file) || pages[0];
  const otherExistingFiles = originalItems.filter((entry) => entry !== item && collectionKey(entry.file) === key).map((entry) => entry.file);
  const attachedPages = isFirst ? pages.filter((page) => !otherExistingFiles.includes(page.file)) : [cover];
  return {
    ...item,
    file: cover.file,
    key,
    pages: attachedPages,
    source: group?.source,
    note: group?.note,
  };
});
allArchiveItems.push(...reviewedGroups.filter((group) => !attachedKeys.has(group.key!)));

export const archivePageCount = new Set(allArchiveItems.flatMap((item) => item.pages?.map((page) => page.file) || [item.file])).size;

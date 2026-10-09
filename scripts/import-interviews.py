"""Create reviewed reading texts without copying original DOCX files to the site."""

import hashlib
import json
from pathlib import Path

from docx import Document

ROOT = Path(__file__).resolve().parents[1]
MATERIALS = Path("/Users/haoo/zunshi-website/materials")
INTERVIEWS = MATERIALS / "interviews"


def read(name):
    return [p.text.strip() for p in Document(INTERVIEWS / name).paragraphs if p.text.strip()]


def section(title, paragraphs, start, end, omit=()):
    return {
        "title": title,
        "paragraphs": [paragraphs[i] for i in range(start, end) if i not in omit],
    }


liu_file = "尊师节口述史访谈记录-刘立才 (1)(1).docx"
he_file = "何龙老师采访录音整理（q&a）(1).docx"
li_file = "李世云老师口述史采访转译(1).docx"
chen_file = "陈锐军谈尊师节访谈稿(1).docx"
collection_file = "教师节口述史.docx"
liu, he, li, chen, collection = map(read, [liu_file, he_file, li_file, chen_file, collection_file])

# Only the contact handoff is removed; keep the answer about the missing recording.
he[37] = "答：不清楚。原本刘海山最有可能留存资料，但他已经不在了。你们可以联系卜群问问她是否留有备份。[联络安排略]"

articles = [
    {
        "slug": "liu-licai",
        "kind": "访谈整理稿",
        "title": "从活动命名，到主持座谈会",
        "intro": "刘立才回忆校园生活、尊师节倡议活动的命名与组织，以及毕业后未能参加北上骑行的遗憾。本页收录既有访谈整理稿的问答部分，不重复刊登同稿前部的概述。",
        "source": f"项目组材料《{liu_file}》 · 问答部分",
        "metadata": "采访：2026年7月17日 · 惠州暨南大学校友会；采访人：张梓恒、吴日瀚、郭世强。",
        "note": "正文为既有整理稿，非录音逐字稿。稿内《暨南铁骑》出版、校庆行程等表述是采访时的计划，不代表已完成；人名和活动名称沿用所选版本。",
        "storySlug": "festival-520",
        "archiveFiles": ["108.jpg", "059-1.jpg", "078.jpg"],
        "sections": [
            section("校园生活与活动命名", liu, 26, 37),
            section("主持座谈会与毕业后的北上消息", liu, 37, 44),
            section("铁骑精神与教师节的多方推动", liu, 44, 57),
            section("倡议初心与座谈会筹备", liu, 57, 63),
            section("编书、校庆与对学子的寄语", liu, 63, 68),
            section("史料线索与通讯社的工作", liu, 68, 74),
        ],
    },
    {
        "slug": "he-long",
        "kind": "访谈整理稿",
        "title": "以报告文学留住倡议的过程",
        "intro": "何龙回忆从退伍、求学到文字工作的经历，以及评审演讲比赛、参与讨论、采访活动参与者、撰写报告文学的过程。他在访谈中明确说，自己没有亲自骑行北上。",
        "source": f"项目组材料《{he_file}》",
        "metadata": "另存录音转写稿可供内部对照；整理稿未注明确切采访日期。",
        "note": "保留整理稿中的问答与回忆措辞，省去一处微信转交的联络安排。2004年纪念会的“二十周年”为原稿用语，按当时第二十个教师节的纪念语境阅读，不据此改写1985年的确立日期。",
        "storySlug": "speech",
        "archiveFiles": ["sup-1.jpg", "089-1.jpg"],
        "sections": [
            section("退伍、求学与师长的帮助", he, 0, 12),
            section("演讲比赛、活动讨论与报告文学", he, 12, 22),
            section("回看教师地位与北上行动", he, 22, 30),
            section("2004年纪念会与录音线索", he, 30, 40),
            section("教师节的作用与尊师的内涵", he, 40, 52),
            section("校园的包容与给访谈者的建议", he, 52, 62),
        ],
    },
    {
        "slug": "li-shiyun",
        "kind": "访谈主题整理",
        "title": "把校园里的倡议变成行动",
        "intro": "李世云从历史系学习与校园文化谈起，回忆社团组织、宣传协调、教师节确立后的庆功会，以及2004年的纪念活动。本页按主题编排所选转写段落，保留采访者、讲述者与原时间标记。",
        "source": f"项目组材料《{li_file}》",
        "metadata": "采访者在稿内标为马敏鑫、张梓恒、郭世强；所选稿未注明确切采访日期。",
        "note": "这是访谈主题整理，不是逐字全文。部分入学和私人生活轶事、离题的旅行及职业经历未收录。音近字、人名和记忆差异沿用原稿；关于骑行队是否抵京的回忆与其他材料有差异，未据此更改历史主线。",
        "storySlug": "festival-520",
        "archiveFiles": ["sup-1.jpg", "078.jpg", "139-1.jpg"],
        "sections": [
            section("历史系的学习与师生关系", li, 0, 16),
            section("刻蜡版、演讲与社团组织", li, 19, 37),
            section("从社团文化到协调宣传", li, 37, 48),
            section("2004年纪念会与校团委支持", li, 49, 59),
            section("卜群的录音与北上经历的回忆", li, 59, 68),
            section("录音去向与资料留存", li, 68, 75),
            section("让校史成为可以传承的力量", li, 91, 98),
            section("从教学到导学", li, 105, 115),
        ],
    },
    {
        "slug": "chen-ruijun",
        "kind": "访谈稿",
        "title": "从文案、问卷到列车广播",
        "intro": "陈锐军结合当年日记、记者证、信件和报纸，讲述尊师节活动的策划、宣传与后来对这段历史的重新认识。本页另收其访谈稿，原有《从尊师节到教师节》回忆节选仍保留。",
        "source": f"项目组材料《{chen_file}》",
        "metadata": "原稿含讲述和末尾答问，未注明确切采访日期。",
        "note": "正文按主题分段，保留原稿讲述，不把讲述中的统计、唯一性判断或个别时间用语另作网站历史断言。稿内“你看”等指向现场展示的材料，不表示对应图片已逐一鉴定；“去年”“今年”沿用讲述时语境。",
        "storySlug": "guangming",
        "archiveFiles": ["089-1.jpg", "114.jpg", "139-1.jpg", "140-1.jpg"],
        "sections": [
            section("倡议产生的社会背景", chen, 0, 11),
            section("演讲、通讯社与日记中的计划", chen, 11, 24),
            section("媒体、调查问卷与北上筹备", chen, 24, 31),
            section("列车上的宣传与教师的回应", chen, 31, 38),
            section("北京的支持、受挫与报纸上的转机", chen, 38, 45),
            section("多方力量与教师节的设立", chen, 45, 54),
            section("重新整理校史与传承的意义", chen, 54, 66),
            section("答问与铁骑传统", chen, 67, 70),
        ],
    },
    {
        "slug": "li-lin",
        "kind": "回忆文章",
        "title": "“台风”是这样诞生的",
        "intro": "李琳回忆饶芃子的课堂、朱川演讲前的预演，以及学习部调整演讲比赛评分的过程。本文从资料汇编收录的同名回忆文章整理，不作为项目组新访谈。",
        "source": "《尊师节口述史·资料汇编》收录的李琳《“台风”是这样诞生的》",
        "metadata": "原汇编未注明此文的写作日期及首发刊物。",
        "note": "保留作者回忆与原文措辞；筹措经费段落前后分别谈到献血筹款的设想与后来不再需要，本站不另断言已实际献血。未用作者回忆替代档案中的日期和人数。",
        "storySlug": "speech",
        "archiveFiles": ["sup-1.jpg", "079.jpg"],
        "sections": [
            section("一堂课带来的启发", collection, 598, 615),
            section("预演与评分中的“台风”", collection, 615, 619),
            section("从演讲走向奔走倡议", collection, 619, 624),
            section("经费、初心与传承", collection, 624, 631),
        ],
    },
    {
        "slug": "meng-yasen",
        "kind": "报道讲述",
        "title": "在学校做学生们的后盾",
        "intro": "蒙雅森的讲述来自资料汇编收录的报道，叙述演讲、北上宣传、学校的支持及教师节确立后的喜讯。此页保持报道的第三人称，不冒充项目组采访或蒙雅森撰写的自述。",
        "source": "《尊师节口述史·资料汇编》收录《【讲述】教师节倡设者蒙雅森教授讲述教师节来历》；文中注明向南方日报记者讲述。",
        "metadata": "汇编未附报道完整署名及确切刊发日期。",
        "note": "原报道将教师节确立记为1985年1月11日，本站主线记为1985年1月21日；原稿日期、里程与人数按报道原貌保留，差异未统一改写。材料类型是报道讲述，非本项目新访谈。",
        "storySlug": "cycling",
        "archiveFiles": ["134-1.jpg", "139-1.jpg"],
        "sections": [
            section("教师节与一场演讲", collection, 532, 539),
            section("调查与北上的学生", collection, 540, 549),
            section("学校的支持与教育界的帮助", collection, 550, 555),
            section("红油漆写下的喜讯", collection, 555, 557),
        ],
    },
    {
        "slug": "bu-qun",
        "kind": "他人回忆与报道",
        "title": "从通讯社到北上宣传",
        "intro": "素材库尚无卜群的独立访谈文本或2004年录音原件。此页汇集现有报道与李世云访谈中关于她的叙述，并逐段说明来源，不将他人的记忆写成她的第一人称口述。",
        "source": "《尊师节口述史·资料汇编》收录的2004年9月9日《南方日报》报道；李世云访谈转写稿；何龙访谈问答整理稿。",
        "metadata": "2004年录音的内容与去向仅由报道、他人回忆提供线索；本站不提供音频播放。",
        "note": "报道提到23分钟的远程录音，但库内没有对应录音文件。李世云对录音的回忆不是录音转录；日后取得原件再补充直接口述。",
        "storySlug": "beijing",
        "archiveFiles": ["sup-8-1.jpg", "sup-11.jpg"],
        "sections": [
            section("南方日报报道中的远程录音", collection, 204, 205),
            section("李世云回忆通讯社与录音内容", li, 62, 66),
            section("何龙访谈中的录音线索", he, 34, 40),
        ],
    },
]

for article in articles:
    for index, part in enumerate(article["sections"]):
        part["id"] = f"section-{index + 1}"

output = ROOT / "src/data/interviews.json"
output.write_text(json.dumps(articles, ensure_ascii=False, indent=2) + "\n")

selected = {
    liu_file: "published: 问答段落26–73；前部概述同内容不重复；刘立才回忆文章另有备份，未重复合并为访谈",
    he_file: "published: 问答整理稿全部；段落37删除微信转交的联络安排",
    li_file: "published: 主题选编；保留段落0–15、19–47、49–74、91–97、105–114；其余为私人/入学轶事、离题旅行或职业讨论及结语",
    chen_file: "published: 全部正文与答问；段落66为答问标记，改为章节标题",
    collection_file: "published excerpts: 蒙雅森报道、李琳回忆文章、卜群相关报道；其余既有朱川/陈锐军节选保留原页面，不重复全文上传汇编",
    "刘立才口述史采访录音转写(1).docx": "reference only: 与刘立才整理稿对应的录音转写，原文件不公开",
    "何龙老师采访录音转写(1).docx": "reference only: 与何龙问答整理稿对应的录音转写，原文件不公开",
    "李世云老师口述史采访转译原始版本(1).docx": "reference only: 同次访谈的原始版本，不重复发布",
}
manifest = []
for source in sorted(MATERIALS.rglob("*.docx")):
    if source.parent != INTERVIEWS and source.parent != MATERIALS:
        continue
    manifest.append({
        "source": str(source.relative_to(MATERIALS)),
        "sha256": hashlib.sha256(source.read_bytes()).hexdigest(),
        "decision": selected[source.name],
        "originalPublished": False,
    })
(ROOT / "docs/interviews-publication.json").write_text(
    json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
)
print(f"Imported {len(articles)} reading texts; inventoried {len(manifest)} source files.")

"""Build reviewed public derivatives; never change the read-only source."""
import hashlib
import json
import re
from pathlib import Path

from docx import Document
from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path("/Users/haoo/zunshi-website/materials/photos/尊师节实物资料汇编整理")
PUBLIC = ROOT / "public/archive"
PUBLIC.mkdir(exist_ok=True)
(PUBLIC / "thumbs").mkdir(exist_ok=True)
OUT = ROOT / "output/archive-review"

# Private contact sheets are inventoried, not uploaded as unredacted facsimiles.
HELD = {
    "051.jpg": "信内含私人家庭住址，待逐行脱敏",
    "052-6.jpg": "信内含私人家庭住址，待逐行脱敏",
    "120-1-1.jpg": "联络表含私人电话与住址",
    "120-1-2.jpg": "联络表含私人电话与住址",
    "120-1.jpg": "联络表截图，含私人电话与住址",
    "120-2.jpg": "含私人家庭地址",
    "120-3.jpg": "私人联络信息",
    "120-4.jpg": "私人联络信息",
    "120-6.jpg": "信内夹有私人联络信息，待逐行脱敏",
    "120-8.jpg": "私人电话与联络信息",
    "120-9.jpg": "私人电话与联络信息",
    "122-2-1.jpg": "私人联络名单",
    "122-2-2.jpg": "私人电话与住址",
    "123.jpg": "内部个人联络名单",
    "补充（2）.jpg": "私人联络名单",
    "补充（5）（1）.jpg": "重复联络表，含私人电话与住址",
    "补充（5）（2）.jpg": "重复联络表，含私人电话与住址",
    "补充（7）（5）.jpg": "照片背面含私人住址与电话",
}
WEB = {"054-6.jpg", "054-7.jpg", "054-8.jpg", "121-3.jpg",
       *[f"补充（8）（{i}）.jpg" for i in range(2, 8)]}
ALIAS = {
    "091至104.jpg": "091-104.jpg", "54-9.jpeg": "054-9.jpg",
    **{f"补充（{i}）.jpg": f"sup-{i}.jpg" for i in (1, 3, 9, 10, 11, 12, 13)},
    **{f"补充（{i}）（{j}）.jpg": f"sup-{i}-{j}.jpg"
       for i, count in ((4, 2), (6, 2), (7, 9), (8, 1)) for j in range(1, count + 1)},
}
# Screenshot crops remove browser chrome only, not historical content.
CROPS = {
    "053-1.jpg": (0, .15, 1, .895),
    "055-1.jpg": (0, .13, 1, .91),
    "061-1.jpg": (0, .34, 1, .70),
    "079.jpg": (0, .21, 1, .825),
    "086-1.jpg": (0, .405, 1, .725),
    "087-1.jpg": (0, .42, 1, .675),
    "105.jpg": (0, .24, 1, .845),
    "113.jpg": (0, .23, 1, .775),
    "117-1.jpg": (0, .315, 1, .695),
    "119-1.jpg": (0, .34, 1, .735),
}
# Existing screenshot covers containing held contact information must not remain
# reachable as orphan public files.
QUARANTINE = {"120-1.jpg", "sup-8-3.jpg"}
for name in QUARANTINE:
    file = PUBLIC / name
    if file.exists():
        target = OUT / "previous-public" / name
        target.parent.mkdir(parents=True, exist_ok=True)
        if not target.exists():
            target.write_bytes(file.read_bytes())
        file.unlink()

catalog = {}
for paragraph in Document(SOURCE / "按编号顺序整理.docx").paragraphs:
    match = re.match(r"^(?:编号)?#(\d+(?:-\d+)?)\s+(.+)", paragraph.text.strip())
    if match:
        catalog[match[1]] = match[2].rstrip("：:")

stages = {}
for stage, ids in {
    "prepare": "047 052 059 061 077 078 080 085 088 089 108 110 111 112 115 116 117 126 127 132 143",
    "north": "079 086 087 091 105 114 118 122 129 131 134",
    "beijing": "051 058 119 120 121 123 124 125 130",
    "after": "045 046 048 049 050 053 054 055 056 057 060 081 082 083 084 090 106 107 109 113 128 133 135 136 139 140 141 142",
}.items():
    for number in ids.split():
        stages[number] = stage

titles = {
    "046": "苏蘅关于尊师节的来信", "047": "郭真惠老师的来信",
    "048": "北京航空学院李罡的来信", "049": "广州医学院莫军的来信",
    "050": "捐书支援九嶷山学院与乐天宇感谢信", "052": "梁晓珈关于发表演讲稿的商讨信",
    "053": "张守祥的响应信与尊师月建议", "054": "教师与社会人士的调查反馈",
    "056": "哈尔滨师范大学学生会响应信", "058": "李燕杰为在京活动出谋划策的来信",
    "060": "华南农业大学杨晓的两封信", "061": "抢救大熊猫义卖活动影像",
    "077": "学生探望退休教师梁榆珍", "080": "李琳关于座谈会与采访安排的来信",
    "081": "李燕杰访欧前给朱川的信", "082": "李燕杰与齐绍华的贺年卡",
    "084": "《广州青年报》关于尊师征文的来信", "085": "朱竞生老师的信与书面发言",
    "105": "郑州二七纪念塔参观券", "109": "尊师节活动媒体报道统计",
    "110": "暨南大学开给列车长的介绍信", "112": "学生通讯社致图书馆馆长感谢信草稿",
    "114": "曾毅生关于媒体发稿的询问信", "116": "设立尊师节的教师调查表",
    "122-3": "郑州座谈会特邀教师名单与谈话要点", "125": "李云扬副校长写给苏老的介绍信",
    "126": "《树尊师之风，立尊师之节》打印传单", "127": "致全国高校学生会的呼吁信",
    "128": "广州杰出青年候选资格信函", "132-1": "1984年5月20日向全国人民发出的倡议",
    "132-2": "广州多所高校共同签署的教师节倡议", "133": "广州杰出青年候选资格证书",
    "143": "《羊城晚报》1984年5月20日尊师活动报道",
    "sup-1": "学生首届演讲比赛现场", "sup-3": "《为了这个九月十日》剪报",
    "sup-8": "在北京与伍真等人的合影", "sup-9": "北师大驻地合影",
    "sup-13": "校园留影",
}
supplement_captions = {
    "sup-1": "补充照片中的学生首届演讲比赛现场；照片背景保留活动名称，具体拍摄日期未注明。",
    "sup-3": "原汇编收存的《为了这个九月十日》剪报，作为倡议历程的回顾材料。",
    "sup-6": "1984年5月20日尊师节活动会场照片。人物及活动说明依据原分类编目。",
    "sup-7": "原编目列为首次尊师活动会场情景。此次补入其余会场照片；不将其误作北上途中的座谈会。",
    "sup-8": "原分类编目记为朱川、卜群、谢韬与伍真等人在北京的合影。",
    "sup-9": "原编目记为1984年8月24日北师大驻地合影。人物名单以原编目为线索，未逐人重新鉴定。",
    "sup-10": "原编目记为1984年8月24日北师大驻地合影，包含方明与宣传队员。",
    "sup-11": "原编目记为1984年8月24日，北京同学墨长江、王燕翔到驻地慰问的合影。",
    "sup-12": "原分类编目记为李燕杰与朱川在暨大的合影。",
    "sup-13": "旧库补充照片中的校园留影；人物与日期尚无足够说明，不作进一步指认。",
}
notes = {
    "052": "编目中的姓名、部分信件落款和年份转录有差异，保留影像供对照，不统一改写。",
    "054": "剔除夹入的百科网页截图。54-9.jpeg 为信件影像，仍保留原编号关联。",
    "055": "可读信件提及“五年前”倡议及卜群拟出国留学，不能直接用作1984年引荐《光明日报》的信件证据。PDF与照片为同一信件，不重复上传。",
    "078": "照片是原编目所列活动合影中的一个画面，不据此认定全部与会者均在画面内。",
    "120": "私人联络表暂不公开；当前展示可公开的来信页，不称为完整联络导图。",
    "sup-7": "原有“座谈会上的交流”条目保留；分类编目将这一组列在首次尊师活动会场，拍摄场合存在图注差异。",
}

def group_key(name):
    if name.startswith("补充"):
        nums = re.findall(r"\d+", name)
        return f"sup-{nums[0]}" if nums[0] != "4" else f"sup-4-{nums[1]}"
    if name == "54-9.jpeg":
        return "054"
    if name.startswith("122-"):
        return "-".join(name.split("-")[:2]).split(".")[0]
    if name.startswith("132-"):
        return name.split(".")[0]
    return name[:3]

groups = {}
inventory = []
for file in sorted((SOURCE / "照片合集").iterdir(), key=lambda p: p.name):
    if file.suffix.lower() not in {".jpg", ".jpeg", ".pdf"}:
        continue
    record = {"source": file.name, "sourceSha256": hashlib.sha256(file.read_bytes()).hexdigest()}
    if file.suffix.lower() == ".pdf":
        record.update(status="duplicate", reason="同一王越来信的PDF备份，已核对扫描页")
    elif file.name in WEB:
        record.update(status="excluded", reason="后期网页截图，不是历史材料原件")
    elif file.name in HELD:
        record.update(status="held", reason=HELD[file.name])
    else:
        name = ALIAS.get(file.name, file.name)
        with Image.open(file) as source_image:
            image = ImageOps.exif_transpose(source_image).convert("RGB")
        if file.name in CROPS:
            bounds = CROPS[file.name]
            w, h = image.size
            image = image.crop(tuple(round(v * (w if i % 2 == 0 else h)) for i, v in enumerate(bounds)))
        image.thumbnail((2800, 2800))
        image.save(PUBLIC / name, quality=90, optimize=True)
        thumb = image.copy()
        thumb.thumbnail((600, 600))
        thumb.save(PUBLIC / "thumbs" / name, quality=82, optimize=True)
        key = group_key(file.name)
        page = {"file": name, "sourceFile": file.name, "label": file.stem}
        groups.setdefault(key, []).append(page)
        record.update(status="published", file=name, group=key,
                      publicSha256=hashlib.sha256((PUBLIC / name).read_bytes()).hexdigest())
    inventory.append(record)

metadata = {}
for key, pages in groups.items():
    pages.sort(key=lambda p: [int(n) for n in re.findall(r"\d+", p["file"])])
    number = key.split("-")[0]
    stage = "supplement" if key.startswith("sup") else stages[number]
    slug = ("festival-520" if stage == "prepare" else "cycling" if stage == "north"
            else "beijing" if stage == "beijing" else "echo" if key in {"128", "133", "142"}
            else "first-teachers-day" if key in {"136", "141"} else "guangming")
    heading = catalog.get(key, catalog.get(number, titles.get(key, "")))
    caption = supplement_captions.get(key, f"朱川提供实物资料汇编中的“{heading}”。影像按原编号归组。")
    metadata[key] = {
        "key": key, "file": pages[0]["file"], "id": f"#{key}" if not key.startswith("sup") else f"补充·{key[4:]}",
        "title": titles.get(key, heading), "caption": caption, "stage": stage,
        "storySlug": slug, "pages": pages,
        "source": "朱川提供实物资料汇编 · 按编号顺序整理 / 按时间和类型分类归档",
        "note": notes.get(key, ""),
    }
metadata_path = ROOT / "src/data/collection.json"
metadata_path.write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n")
(OUT / "publication-manifest.json").write_text(json.dumps(inventory, ensure_ascii=False, indent=2) + "\n")
print(json.dumps({"groups": len(groups), "publishedImages": sum(r["status"] == "published" for r in inventory),
                  "heldImages": sum(r["status"] == "held" for r in inventory),
                  "webScreenshots": len(WEB)}, ensure_ascii=False))

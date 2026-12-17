# 张俊豪的口腔颌面外科复习笔记

[打开个人主页](https://louyuhang211.github.io/zhang-junhao/) · [浏览章节](https://louyuhang211.github.io/zhang-junhao/#chapters) · [开始练习](https://louyuhang211.github.io/zhang-junhao/#practice)

九个章节包括颌面部应用解剖、口腔局部麻醉、牙及牙槽外科、口腔颌面部感染、口腔颌面部损伤、颌骨囊肿与肿瘤、唾液腺疾病、颞下颌关节疾病、唇裂与腭裂。

每章有四则笔记和四道原创单选题。可选择分章练习、随机五题、整套练习或收藏自测。选项顺序会打乱。题目答错后自动收进错题本，再次答对后移出。笔记是否掌握由读者自行标记。按 `/` 或 `Ctrl + K` 搜索，按 `Esc` 关闭搜索。

收藏、掌握进度和错题使用浏览器的本地存储。更换浏览器、设备或清理站点数据后，原记录不会随之迁移。页面不需要账号，也没有接入第三方统计。

## 学习资料

笔记和题目为复习用途，未经过临床同行审校，不代替教材、诊疗意见或急救服务。每个考点和题目解析都列出了相应的参考链接，例如 [MSD 手册的下颌骨与面中部骨折章节](https://www.msdmanuals.com/professional/injuries-poisoning/facial-trauma/fractures-of-the-mandible-and-midface)、[NIDCR 的颞下颌关节资料](https://www.nidcr.nih.gov/health-info/tmd)和 [CDC 的唇腭裂资料](https://www.cdc.gov/birth-defects/about/cleft-lip-cleft-palate.html)。插画仅作视觉提示，解剖细节请以专业图谱为准。

## 维护

静态 HTML、CSS 和 JavaScript 直接由 GitHub Pages 从 `main` 分支根目录发布，无需构建。可在仓库目录运行 `python -m http.server 8000 --bind 127.0.0.1` 后访问本机预览。

- `content.js` 保存章节、考点、题目与来源。每题的首个选项为正确答案，页面展示时随机排序。维护已有条目时请保留考点编号和顺序，以便对应本地学习记录。
- `app.js` 处理目录、阅读、检索、练习与浏览器存储。
- `assets/serif.woff2` 为 [Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notoserifsc) 的标题字形子集，随附 [SIL OFL 1.1 许可](assets/OFL.txt)。

## 插图说明

使用内置 ImageGen 生成封面及章节插画，网站使用 WebP 格式。以下保留生成提示词。

<details>
<summary>封面插图 · assets/hero.webp</summary>

Use case: scientific-educational
Asset type: a single editorial hero illustration for the cover of a refined Chinese oral and maxillofacial surgery study notebook.
Create one gorgeous, very detailed hand-engraved human skull isolated on PURE untextured WHITE. A strictly anatomically believable adult human skull in LEFT-facing near lateral view turned about 15 degrees towards the viewer for some dimension. Show the ENTIRE cranium and jaw. The intact ivory upper and lower teeth meet naturally, correct realistic size and count. No neck. Emphasize the shapes of the jaw and cheekbone. It should feel like a beautiful antique medical atlas copperplate etching. Masterful, delicate directional pen-and-ink linework, stippling and very fine cross hatching in warm charcoal ink, creamy bone-white lighted areas, rich graphite-dark recesses, precise visible sutures and anatomy. Exception: the whole bony mandible (lower jaw from chin to condyle ONLY, not the teeth or upper jaw) is tinted with a strong, translucent muted vermilion / burnt sienna RED watercolor wash with matching darker red etched hatching for shading. Keep teeth white. No other color anywhere. Luminous, scholarly and refined. Square composition, centered single subject fills the frame closely with 5% white margin all around. No crop. No background graphics, no cast shadow, NO letters, lines outside the skull, arrows, annotations, labels, page edges, captions, borders, symbols, watermarks or extras. No horror. No photographic or 3D render quality.

</details>

<details>
<summary>九章插图 · assets/chapters.webp</summary>

Use case: illustration-story
Asset type: a precise square 3 by 3 sprite sheet of NINE tiny antique scientific engravings for the chapter index of a dental surgery notebook, pure white background.
Divide the page into NINE equal square cells across three rows and three columns with INVISIBLE borders. Each illustration is isolated and centered EXACTLY within its own cell, fills only 64 percent of the cell, generous clean white margin on ALL sides of each object. The nine centers are at one sixth, one half, five sixths in both axes. No lines or borders between cells. Each square contains ONE distinct subject in the order below.
Top left: a single U-shaped human mandible bone with lower teeth in three quarter view seen slightly from above.
Top middle: a vintage metal dental cartridge syringe with finger rings, thumb ring and thin needle, diagonal from bottom left to top right.
Top right: a beautiful detailed single isolated large three-rooted molar tooth, standing with a slight tilt, crown up and roots pointing down.
Middle left: a round cluster of a few microscopic textured coccus bacteria drawn like an engraved microbiology textbook.
Middle center: a small four-hole orthopedic titanium mini bone plate with two small titanium screws beside it, diagonally arranged.
Middle right: an antique brass optical microscope with eyepiece, objective, stage and foot.
Bottom left: a lobulated salivary gland with one long thin tapering duct, like a tiny bunch of lobules.
Bottom center: close-up of the anatomy of one temporomandibular joint in profile including the condylar head of the mandible and the articular disc, cropped detail.
Bottom right: the lips and base of the nose of an antique classical statue as a study of normal lips only, frontal view.
Consistent art direction across all NINE: extremely tasteful vintage medical fine pen and ink etchings, fine crosshatching and sensitive tapered dark charcoal lines, beautiful ivory highlights, light warm grey shading, with a single very subtle touch of diluted terracotta red watercolor accent on a small detail of each illustration. Pure clean white background, no shadow. White margins. No extra drawings, absolutely NO text, letters, labels, watermarks, numbers, lines, grid lines, decorative borders or frames anywhere. No graphic violence. Square canvas.

</details>

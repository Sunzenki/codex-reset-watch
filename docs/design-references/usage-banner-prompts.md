# 共享额度与额度查询精选配图

2026-12-01 使用内置 ImageGen 生成森林手账水彩插画。两篇各有独立桌面和手机构图，简中、繁中、英文使用同一套图，替代文本随文章语言切换。插画示意额度概念，读数和操作路径以文章正文为准。

| 文章 | 桌面横幅 1950 × 300 | 手机封面 1500 × 600 |
| --- | --- | --- |
| 12 月共享额度 | [共享额度桌面稿](../../public/images/guides-shared-usage-banner.webp) | [共享额度手机稿](../../public/images/guides-shared-usage.webp) |
| 额度查询指南 | [额度查询桌面稿](../../public/images/guides-usage-dashboard-banner.webp) | [额度查询手机稿](../../public/images/guides-usage-dashboard.webp) |

WebP 共 189,948 字节。桌面稿裁去上下纸面留白，额度查询稿在左右延展纸色，以 6.5:1 导出并保留完整图案。手机稿按 2.5:1 导出。

## 最终生成提示词

### 两次原始生成的通用要求

```text
Use case: illustration-story. Make a finished editorial watercolor illustration for the Featured Reading carousel of the Codex Reset Watch forest journal. A delicate, flat overhead composition on warm ivory paper (#fff8ee), fine subtle watercolor grain, restrained botanical sprigs and soft pencil outlines. Use muted sage, pale cornflower blue, warm apricot and a little muted berry ink (#754652). Clear readable shapes, clean edges, almost no shadow. The HTML heading lives underneath; no text, letters, digits, logos, branding, screenshots, captions, percentages, rulers, frames or decorative borders in the art. This is a conceptual editorial picture, with no product interface or promise about quantities.
```

### 共享额度手机版

在通用要求后追加以下内容。

```text
Shared ChatGPT and Codex usage. Draw a rounded sage speech-bubble card at the left and a soft blue terminal card with a tiny graphic chevron and square cursor at the right, balanced and clearly different. From the two cards, separate fine ink lines flow inward to the SAME single apricot-and-sage low horizontal usage strip in the middle, like two sources entering one common paper tracker. Both lines terminate at that single strip. No other meters, stacks or branches. This cover illustrates a single allowance shared by two tools.
Compact version for phones, originally 2.5:1. Make one tight horizontal composition readable on a 340px-wide display. Use bold silhouette and simple smooth marks, a small painted olive sprig at each end and warm paper across the full canvas. Fit every meaningful item inside x=6%–94% and y=23%–77% so the center can be exported as a 2.5:1 banner without cutting any of the illustration. No large empty space between the key objects.
```

### 额度查询桌面版

在通用要求后追加以下内容。

```text
Finding your Codex usage. Use a clearly distinct composition: a large vintage berry-colored magnifying glass angled over a long warm journal note with a short sage progress swash, one blue line and a few tiny separated paper line marks. Off to the right a flat apricot pocket-clock silhouette with subtle clock hands suggests finding the next reset time. The lens, usage note and clock are the three legible focal elements, with no chat, terminal, interface chrome or fake reading. This cover illustrates checking remaining allowance and renewal time.
Desktop panoramic version. Frame for a 6.5:1 crop (1950 × 300 web target), visually well filled left-to-right. Critical: even if the source canvas is taller, design ALL focal objects, every connecting line and leaf entirely INSIDE the low central horizontal band y=35% to y=65% of the canvas; the top and bottom 35% must be plain warm ivory, deliberately expendable. Make the focal pieces short and broad, close to one horizontal centerline. Use varied elements across the usable width, with a small painted sage sprig near each horizontal end of the strip, not in the canvas corners. Leave breathing room around each object within the strip.
```

### 共享额度桌面版

以上面的共享额度手机版为输入。

```text
Use case: precise-object-edit. Edit target: the supplied watercolor editorial illustration. Preserve the forest journal watercolor style, ivory paper grain, muted green Chat bubble, pale blue terminal tile, single apricot/sage usage tracker, berry ink arrows, and the two corner sprigs. Redesign their positions for a very narrow 6.5:1 panoramic crop. The entire object arrangement must now be on ONE straight horizontal row: horizontally flattened speech bubble on far left, a short arrow pointing RIGHT, a long very low single pill-shaped tracker in the middle, a short arrow pointing LEFT, and a horizontally flattened terminal tile on far right. The two arrows must point inwards to the same strip. No stacking. Put all silhouettes, thin branches, the arrows and the tracker entirely inside the middle 32% of the 2.5:1 canvas height (34% to 66%), so the plain ivory top and bottom can be cropped away. The row fills most of the canvas width, with tiny muted olive sprigs beyond the cards, left and right. Match the colors of the input, the cream at both short edges and the delicate hand painted strokes. Keep the surrounding paper quiet and pale. No letters, title, labels, numerals, logos, or extra trackers.
```

### 额度查询手机版

以上面的额度查询桌面原图为输入。

```text
Use case: precise-object-edit. Edit target: the supplied forest-journal watercolor artwork, for the compact cover of the same usage guide. Compose a polished wide 2.5:1 compact horizontal strip. Preserve the berry-colored magnifying glass over a pale apricot torn usage note with short sage progress strip and blue line. Keep the golden pocket watch at right with plain hands and a few marks, no digits. Bring the lens, note and watch a little closer, increasing their size within the frame to fit a 330px mobile preview. Keep a tiny green twig and a few pale blue petals at each distant edge, drawn on the same light ivory paper. Remove excessive vertical empty paper: aim for artwork filling the center 74% of the full visible height, with 13% clean margins, not touching the edges. Use the same soft muted palette, pencil lines, barely visible shadows, and pressed leaf details. The objects should stay readable when seen small. No text, labels, logos, exact dashboard UI, or numeric readings.
```

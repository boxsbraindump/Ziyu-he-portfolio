# Prefrontal Lab 案例页改造 — 修改记录

**日期：** 2026-06-25
**范围：** `/projects/prefrontal-lab` 案例详情页（重建为数据可视化版）+ 首页该项目卡片指标
**状态：** ⚠️ **仅本地改动，未部署、未 git push**。线上仍是旧版。
**改动文件：** `src/main.jsx`、`src/styles.css`（其余仓库里的未提交文件与本次无关）

---

## 一句话总结

把 Prefrontal Lab 案例页**保留原顶部 hero**，下方正文整体替换成一个新的「editorial + 数据可视化」版本（6 段叙事 + Impact 数据图表 + 音效用户声音卡 + pull quote），并把这一页改成**纯白背景、统一宽度、纯白卡片**的干净风格。用 portfolio 自己的 Tailwind / slate / 靛蓝体系实现，和站点一致。

---

## 详细改动

### 1. 新增 editorial 案例页组件（数据可视化版）
- 在 `src/main.jsx` 新增组件 `PrefrontalCaseStudyPage`，以及辅助组件 `EditorialSection`、`ImpactBar`。
- 结构：**保留原 hero**（Back to projects / 标题 / summary / highlights / View Live Site / facts 条）→ 下接 6 段：
  - `01 Origin`、`02 Challenge`、`03 Process`（5 个关键决策）、`04 Solution`（真机截图：桌面 hub + 2 张手机）、`05 Impact`（数据可视化）、`06 Reflection`（pull quote 收尾）。
- **路由**：把该 study 的 `storyLayout` 从 `"timeline"` 改为 `"editorial"`；在 `CaseStudyPage` 里新增分支 `if (study.storyLayout === "editorial") return <PrefrontalCaseStudyPage .../>`。其它案例（Whimsy / Nekopaw）不受影响，仍走原模板。

### 2. Impact 数据可视化（真实数据，来自 Cloudflare D1）
- 卡片式图表：
  - **Reach · Cloudflare 30-day**：3.58k unique visitors（保留原数字）
  - **Depth · completion**：65.6%（开始的游戏中完成的比例，约 84k 次交互）
  - **Retention**：29.5% 多日复访（≥2 天）+ 进度条（≥3 天 15.2%）
  - **Audience**：移动端 75% / 中英 84:16（条形）
  - **Game popularity**：5 个游戏人气排行条（Schulte 519 绿色领先，其余 390–467 均衡）
  - **Performance**：主 JS 包 995KB → 421KB（−57%）
  - **音效「用户声音」卡**（绿色渐变）：引用 *"I love the sound of the final score ticking up — it feels like a real achievement."* + 观察文字。
- **关键框定**：把 Cloudflare 的 3.58k 定为「到达 / reach」，D1 的完成率/复访/设备/游戏分布定为「深度 / depth」，两者并列、各自标注来源，**不互相覆盖**。

### 3. 首页该项目卡片指标（`projects[0].metrics`）
- 由 `3.58k unique visitors / 184 visitors in 24 hours / 30-day Cloudflare snapshot / Modes added from feedback`
- 改为 `3.58k unique visitors / ~65% game completion / 75% of play on mobile / Modes + sound from feedback`（到达 + 参与 + 迭代故事）。

### 4. 样式：把这一页改成纯白、统一宽度（`src/styles.css` + 组件 className）
- **背景纯白**：原 `.showcase-page` 有青/米色渐变；新增 `.showcase-page.prefrontal-showcase { background:#fff !important; background-image:none !important; }`；hero 块 `#f8fafc → #fff`；main 由 `bg-slate-50 → bg-white`。
- **统一宽度**：外层容器 `max-w-5xl → max-w-3xl`（≈768px 居中），去掉正文/段落/引用里的 `max-w-2xl` 限制，让文字和卡片**同宽**（实测 704px），解决「文字偏左、右边空」。
- **facts 灰带删除**：`.prefrontal-showcase .showcase-facts` 背景 `#f8fafc → transparent`。
- **数据卡片纯白**：站点有全局「纸张皮肤」把所有 `.bg-white` 强制刷成米色 `!important`（`styles.css` 第 ~1632 行）。新增**限定本页**的覆盖 `.prefrontal-showcase .bg-white { background-color:#fff !important; }`，让卡片回到纯白（不影响其它页的米色主题）。
- **删除底部重复链接**：移除 Reflection 末尾的 "Visit prefrontal-lab.com" 按钮（顶部 hero 已有 View Live Site）。

---

## 数据核对（重要）

之前页面写「3.58k unique visitors」，与我从 D1 直接查询的数字不同，核对结论为**两套不同系统、不矛盾**：

| 指标 | 数值 | 来源 |
|---|---|---|
| 3.58k unique visitors（30 天） | 全站到达 | Cloudflare Web Analytics（beacon 计全部访客） |
| 847 visitors / 2,902 sessions / 84,139 events | 实际参与 | 产品自建 D1 事件分析（只记真正玩过的人） |
| 完成率 65.6%、复访 29.5%、移动 75%、中英 84:16 | 参与深度（比率，稳定） | D1 事件分析 |

> 所以 3.58k 保留为「reach」，D1 数据作为「depth」补充，二者并列展示。

---

## 验证

- `npm run build` ✅ 通过（无报错）。
- 计算样式确认：页面背景 `rgb(255,255,255)`、卡片 `rgb(255,255,255)`、facts 背景 `transparent`、文字与卡片同宽 704px、底部链接已移除、hero 图在生产构建可正常加载。
- ⚠️ 本次会话的预览**截图功能一直卡死**（预览基础设施问题，与代码无关），故多处以计算样式 / DOM 检查代替截图确认。

---

## 已知事项 / 可选清理

- **图片在「软链接 dev 预览」里会 403 裂图**：这是我为本地预览用 junction 软链接跑 dev server 导致 Vite 文件访问限制（fs.allow）拦截真实图片路径。**不是 portfolio 的问题** —— 你直接 `npm run dev` 或部署后图片正常。带图预览请用生产构建：`http://localhost:5183/projects/prefrontal-lab`。
- **本地辅助文件 `serve-dist.cjs`**：我新建的、用来本地预览生产构建 `dist/` 的小静态服务器，**不属于 App**，可随时删除。
- **死代码**：`caseStudies['/projects/prefrontal-lab']` 里旧的 `sections`（含我先前加的音效/参与文字）现在已不再渲染（页面改用新 editorial 组件），`facts` 仍在用。旧的 `CaseStudyShowcasePage`（timeline 布局）目前无人使用。如需可后续清理。

---

## 预览 & 下一步

- **带图预览（=上线效果）**：`http://localhost:5183/projects/prefrontal-lab`
- **实时 dev（改即刷新，但图 403）**：`http://localhost:5182/projects/prefrontal-lab`
- 改完若要上线：需你明确说「部署」或「push」（按约定，未经你确认不会推送/部署）。

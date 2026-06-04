import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const siteUrl = "https://example.com";

const niches = [
  {
    slug: "teacher-certification",
    title: "教师资格证资料转题库服务",
    audience: "教师资格证培训机构、教资讲师、备考社群运营者",
    material: "教资讲义、章节知识点、历年真题、错题截图",
    deliverable: "结构化题库 Excel、章节练习卷、答案解析、可导入考试系统的 CSV",
    pain: "教资资料多但题库整理耗时，老师每周都要重复出题、排版和改答案。",
    keywords: ["教师资格证题库整理", "教资资料转题库", "教资练习卷生成"]
  },
  {
    slug: "accounting-certification",
    title: "会计考证资料转题库服务",
    audience: "初级会计、中级会计、CPA 培训老师和机构",
    material: "会计考点讲义、章节习题、真题解析、直播课笔记",
    deliverable: "章节题库、考点标签、错题专项练习、周测卷和答案解析",
    pain: "会计考点细、公式和概念多，人工整理题库容易漏标签、漏解析。",
    keywords: ["会计题库整理", "初级会计练习题生成", "CPA 资料转题库"]
  },
  {
    slug: "adult-vocational-training",
    title: "职业培训资料转题库服务",
    audience: "职业技能培训、企业内训、上岗考试和安全培训机构",
    material: "培训手册、制度文件、PPT、考试大纲、岗位 SOP",
    deliverable: "岗位题库、培训测验、A/B 卷、答案解析、成绩统计字段",
    pain: "培训资料常常只有文档，没有可测验的题库，组织考试前需要大量人工录题。",
    keywords: ["职业培训题库", "企业内训考试题库", "安全培训资料转题"]
  },
  {
    slug: "language-training",
    title: "英语与小语种资料转练习册服务",
    audience: "雅思、托福、四六级、小语种培训老师",
    material: "阅读材料、词汇表、课堂讲义、语法讲解、口语题库",
    deliverable: "阅读理解题、词汇练习、语法选择题、答案解析和 Word 练习册",
    pain: "语言培训需要大量可练材料，老师常把时间花在改写题目和排版上。",
    keywords: ["英语练习册生成", "雅思资料转题库", "托福阅读题生成"]
  },
  {
    slug: "postgraduate-exam",
    title: "考研资料转题库与周测卷服务",
    audience: "考研辅导老师、考研资料号、考研训练营",
    material: "考研讲义、知识点框架、历年真题、冲刺资料",
    deliverable: "章节题库、每日练习、周测卷、答案解析和复习标签",
    pain: "考研资料更新快，训练营需要持续产出练习题和阶段测试。",
    keywords: ["考研资料转题库", "考研周测卷生成", "考研讲义出题"]
  },
  {
    slug: "school-internal-quiz",
    title: "校内课程资料转练习题服务",
    audience: "校内课程老师、助教、课程运营团队",
    material: "课程 PPT、课堂笔记、实验指导书、作业讲评材料",
    deliverable: "课堂小测、课后练习、题库表、答案解析和知识点标签",
    pain: "老师有课程资料，但把资料拆成小测和练习题需要额外时间。",
    keywords: ["课程资料转练习题", "课堂小测生成", "PPT 生成题库"]
  }
];

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function pageHtml(niche) {
  const keywordText = niche.keywords.join("、");
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(niche.title)} | 资料转题库</title>
  <meta name="description" content="${escapeHtml(niche.pain)} 交付 Excel、Word、PDF 题库和周测卷。">
  <link rel="stylesheet" href="../assets/site.css">
</head>
<body>
  <main class="page">
    <nav><a href="../index.html">资料转题库服务</a></nav>
    <section class="hero-small">
      <p class="eyebrow">${escapeHtml(keywordText)}</p>
      <h1>${escapeHtml(niche.title)}</h1>
      <p>${escapeHtml(niche.pain)}</p>
      <a class="btn" href="../samples/question-bank-sample.csv">下载题库样例</a>
    </section>
    <section class="grid">
      <article class="card">
        <h2>适合客户</h2>
        <p>${escapeHtml(niche.audience)}</p>
      </article>
      <article class="card">
        <h2>可处理资料</h2>
        <p>${escapeHtml(niche.material)}</p>
      </article>
      <article class="card">
        <h2>交付内容</h2>
        <p>${escapeHtml(niche.deliverable)}</p>
      </article>
    </section>
    <section class="card">
      <h2>首单测试</h2>
      <p>首单 199 元起，30 页以内资料，交付 20-40 道题，包含答案、解析、知识点和可编辑文件。先做 5 道样题确认风格，再批量生成。</p>
      <p>客户只需要提供自有或授权资料、课程对象、题型要求、题量和输出格式。</p>
    </section>
  </main>
</body>
</html>
`;
}

const css = `:root{--ink:#18212f;--muted:#5c6678;--line:#d9dee8;--paper:#f7f8fb;--brand:#116b5f;--hot:#d24b31;--white:#fff}*{box-sizing:border-box}body{margin:0;font-family:"Microsoft YaHei",Arial,sans-serif;color:var(--ink);background:var(--paper);line-height:1.65}.page{width:min(1040px,calc(100% - 32px));margin:0 auto;padding:28px 0 56px}nav{margin-bottom:32px}nav a{color:var(--brand);font-weight:700;text-decoration:none}.hero-small{background:var(--white);border:1px solid var(--line);border-radius:8px;padding:34px;margin-bottom:18px}.eyebrow{color:var(--hot);font-weight:700;margin:0 0 8px}h1{font-size:clamp(32px,5vw,52px);line-height:1.1;margin:0 0 16px}h2{font-size:20px;margin:0 0 10px}p{color:var(--muted);margin:0 0 14px}.btn{display:inline-flex;align-items:center;min-height:42px;border-radius:6px;background:var(--brand);color:#fff;text-decoration:none;font-weight:700;padding:10px 14px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-bottom:14px}.card{background:var(--white);border:1px solid var(--line);border-radius:8px;padding:18px}@media(max-width:760px){.grid{grid-template-columns:1fr}.hero-small{padding:22px}}`;

const posts = niches.flatMap((niche) => [
  {
    channel: "小红书",
    title: `${niche.title}：老师不该把时间耗在重复整理题库上`,
    hook: niche.pain,
    cta: "评论或私信“样题”，免费做 5 道题库样例。"
  },
  {
    channel: "公众号/知乎",
    title: `如何把${niche.material.split("、")[0]}变成可导入题库`,
    hook: `面向${niche.audience}，拆解从资料到题库、周测卷、答案解析的交付流程。`,
    cta: "下载样例 CSV，按自己的资料试跑一套。"
  }
]);

await mkdir(path.join(root, "assets"), { recursive: true });
await mkdir(path.join(root, "landing"), { recursive: true });
await writeFile(path.join(root, "assets", "site.css"), css, "utf8");

for (const niche of niches) {
  await writeFile(path.join(root, "landing", `${niche.slug}.html`), pageHtml(niche), "utf8");
}

const index = `# 自动入站获客页面索引

${niches.map((niche) => `- [${niche.title}](landing/${niche.slug}.html)：${niche.keywords.join("、")}`).join("\n")}
`;
await writeFile(path.join(root, "traffic-index.md"), index, "utf8");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}/index.html</loc></url>
${niches.map((niche) => `  <url><loc>${siteUrl}/landing/${niche.slug}.html</loc></url>`).join("\n")}
</urlset>
`;
await writeFile(path.join(root, "sitemap.xml"), sitemap, "utf8");

const calendar = ["channel,title,hook,cta"].concat(
  posts.map((post) =>
    [post.channel, post.title, post.hook, post.cta]
      .map((value) => `"${String(value).replaceAll('"', '""')}"`)
      .join(",")
  )
).join("\n");
await writeFile(path.join(root, "content-calendar.csv"), `${calendar}\n`, "utf8");

console.log(`Generated ${niches.length} landing pages and ${posts.length} content ideas.`);

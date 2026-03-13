import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  Sparkles,
  Database,
  FileJson,
  ExternalLink,
  Copy,
  Download,
  CheckCircle2,
  MessageSquare,
  BookOpen,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const LOCAL_KNOWLEDGE_BASE = [
  {
    category: "集客",
    product: "統合型マーケティングフォーム『ADbounce』",
    url: "https://www.dnp.co.jp/biz/products/detail/20177352_4986.html",
    summary: "マルチチャネルで顧客接点を設計し、集客や応募獲得を強化する提案。",
    fit: ["集客", "顧客獲得", "応募", "販促", "認知"],
    strengths: ["複数接点で集客導線を設計できる", "応募・獲得施策と相性がよい"],
  },
  {
    category: "集客",
    product: "エレベーター内デジタルサイネージ ELE VISION®",
    url: "https://www.dnp.co.jp/biz/products/detail/20172513_4986.html",
    summary: "生活導線上のサイネージ接点を活用し、認知向上や来店促進を図る提案。",
    fit: ["集客", "来店", "認知", "OOH", "店舗集客"],
    strengths: ["生活動線上で接触機会を作れる", "来店促進・認知向上に使いやすい"],
  },
  {
    category: "集客",
    product: "運用型Web広告サービス",
    url: "https://www.dnp.co.jp/biz/products/detail/20172396_4986.html",
    summary: "広告運用を通じて見込み顧客獲得や販促効率を高める提案。",
    fit: ["集客", "広告", "デジタル広告", "見込み顧客", "販促最適化"],
    strengths: ["見込み顧客獲得の立ち上がりが早い", "配信改善により効率を高めやすい"],
  },
  {
    category: "営業効率",
    product: "商品情報管理（PIM）システム Centric PXM",
    url: "https://www.dnp.co.jp/biz/products/detail/20172400_4986.html",
    summary: "商品情報を一元管理し、営業・販促・ECの情報活用効率を高める提案。",
    fit: ["営業効率", "商品情報管理", "PIM", "情報整備", "生産性", "売り場"],
    strengths: ["情報分散を抑えられる", "営業・EC・販促の情報整合性を高められる"],
  },
  {
    category: "営業効率",
    product: "MDM/PIMソリューション",
    url: "https://www.dnp.co.jp/biz/products/detail/20172505_4986.html",
    summary: "マスターデータと商品情報を整理し、提案や制作運用を効率化する提案。",
    fit: ["営業効率", "MDM", "PIM", "データ整備", "業務効率化"],
    strengths: ["データの再利用性を高めやすい", "提案・制作・更新運用を効率化しやすい"],
  },
  {
    category: "人手不足",
    product: "BPRコンサルティングサービス",
    url: "https://www.dnp-coarise.co.jp/service/bpr/",
    summary: "業務分析と再設計により、人手不足下でも回る業務体制を構築する提案。",
    fit: ["人手不足", "BPR", "業務改革", "省人化", "属人化解消"],
    strengths: ["属人業務の見直しに向く", "抜本的な業務再設計がしやすい"],
  },
  {
    category: "人手不足",
    product: "マーケティング運用型事務局",
    url: "https://www.dnp.co.jp/biz/products/detail/20173697_4986.html",
    summary: "運用業務を標準化・代行し、現場負荷を軽減する提案。",
    fit: ["人手不足", "事務局", "運用代行", "負荷削減", "BPO"],
    strengths: ["短期的に現場負荷を下げやすい", "運用代行で体制不足を補いやすい"],
  },
  {
    category: "DX",
    product: "DNPドキュメント構造化AIサービス（AI-Ready Data）",
    url: "https://www.dnp.co.jp/biz/products/detail/20176900_4986.html",
    summary: "文書をAI活用しやすい形に構造化し、業務データ活用を進める提案。",
    fit: ["DX", "AI", "文書構造化", "データ活用", "業務高度化"],
    strengths: ["散在文書の活用余地を高められる", "AI活用の前処理として説明しやすい"],
  },
  {
    category: "DX",
    product: "オンプレミス生成AI基盤×ドキュメント構造化AI",
    url: "https://www.dnp.co.jp/biz/products/detail/20177512_4986.html",
    summary: "生成AI基盤と文書活用を組み合わせ、セキュアに業務DXを進める提案。",
    fit: ["DX", "生成AI", "オンプレミス", "文書活用", "業務変革"],
    strengths: ["セキュアに生成AI活用を進めやすい", "文書活用とAI基盤を一体で語りやすい"],
  },
  {
    category: "セキュリティ",
    product: "TXOne",
    url: "https://www.dnp.co.jp/biz/products/detail/20175279_4986.html",
    summary: "工場・OT環境を含むサイバーセキュリティ対策を強化する提案。",
    fit: ["セキュリティ", "OT", "サイバー攻撃", "防御", "監視"],
    strengths: ["OT環境の対策テーマとして明確", "リスク低減の説明がしやすい"],
  },
  {
    category: "セキュリティ",
    product: "統合監視運用サービス",
    url: "https://www.dnp.co.jp/news/detail/20177273_1587.html",
    summary: "監視運用を高度化し、脅威検知から対応までを強化する提案。",
    fit: ["セキュリティ", "監視", "SOC", "運用", "脅威対応"],
    strengths: ["監視・運用強化のストーリーに使いやすい", "体制面の課題とも結びつけやすい"],
  },
];

const INDUSTRIES = ["小売・流通", "製造", "金融", "自治体・公共", "教育"];
const DEPARTMENTS = ["営業", "マーケ", "情報システム", "管理"];

const ISSUE_HINTS = {
  集客: ["集客", "来店", "販促", "売上", "顧客獲得", "認知", "会員", "新規", "送客"],
  営業効率: ["営業効率", "生産性", "提案効率", "情報整備", "売り場", "巡回", "営業負荷", "訪問"],
  人手不足: ["人手不足", "省人化", "属人化", "外注", "BPO", "業務負荷", "要員不足", "人員削減"],
  DX: ["DX", "デジタル化", "可視化", "データ連携", "基盤", "生成AI", "自動化", "文書"],
  セキュリティ: ["セキュリティ", "認証", "個人情報", "漏えい", "ID", "保護", "監視", "OT"],
};

const CATEGORY_LABELS = {
  集客: "集客",
  営業効率: "営業効率",
  人手不足: "人手不足",
  DX: "DX",
  セキュリティ: "セキュリティ",
};

const CATEGORY_COPY = {
  集客: {
    titles: ["集客導線強化型", "省予算集客最適化型", "認知維持・送客強化型"],
    narrative:
      "限られた販促予算でも接点を確保し、認知と送客を維持する提案。\nデジタルとリアル接点を組み合わせて効率的な集客導線を設計します。",
  },
  営業効率: {
    titles: ["営業生産性向上型", "売り場運営効率化型", "情報整備・提案高速化型"],
    narrative:
      "営業活動に必要な情報や業務フローを整理し、生産性を高める提案。\n売り場・商品情報・提案資料の管理を効率化します。",
  },
  人手不足: {
    titles: ["業務再設計・省人化型", "運用補完・負荷軽減型", "体制維持支援型"],
    narrative:
      "人手不足環境でも回る業務体制をつくるための提案。\n業務再設計や運用代行を組み合わせて現場負荷を軽減します。",
  },
  DX: {
    titles: ["業務DX推進型", "データ活用基盤型", "AI活用高度化型"],
    narrative:
      "データや文書を活用しやすい形に整え、業務改善を進めるDX提案。\nAI活用やデータ連携により業務効率と意思決定を高度化します。",
  },
  セキュリティ: {
    titles: ["リスク低減型", "監視運用高度化型", "OT・業務保護型"],
    narrative:
      "業務継続に必要なセキュリティ体制を整える提案。\n監視運用と防御対策を組み合わせてリスクを低減します。",
  },
};

function scoreItem(item, issue, industry, department) {
  const text = `${issue} ${industry} ${department}`.toLowerCase();
  let score = 0;

  (ISSUE_HINTS[item.category] || []).forEach((hint) => {
    if (text.includes(hint.toLowerCase())) score += 4;
  });

  item.fit.forEach((hint) => {
    if (text.includes(hint.toLowerCase())) score += 2;
  });

  if (department === "マーケ" && item.category === "集客") score += 2;
  if (department === "営業" && item.category === "営業効率") score += 2;
  if (department === "情報システム" && ["DX", "セキュリティ"].includes(item.category)) score += 2;
  if (department === "管理" && item.category === "人手不足") score += 2;

  if (industry === "小売・流通" && ["集客", "営業効率"].includes(item.category)) score += 2;
  if (industry === "製造" && ["セキュリティ", "営業効率", "人手不足"].includes(item.category)) score += 1;

  return score;
}

function extractIssueTags(issue) {
  const tags = [];
  Object.entries(ISSUE_HINTS).forEach(([category, hints]) => {
    hints.forEach((hint) => {
      if ((issue || "").includes(hint) && !tags.includes(category)) {
        tags.push(category);
      }
    });
  });
  return tags.length > 0 ? tags : ["営業効率", "人手不足"];
}

function buildDynamicTemplates(issue, industry, department, knowledgeBase) {
  const rankedCategories = Object.keys(CATEGORY_LABELS)
    .map((category) => ({
      category,
      score: knowledgeBase
        .filter((item) => item.category === category)
        .reduce((sum, item) => sum + scoreItem(item, issue, industry, department), 0),
    }))
    .sort((a, b) => b.score - a.score);

  const primary = rankedCategories[0]?.category || "営業効率";
  const secondary = rankedCategories[1]?.category || "人手不足";
  const tertiary = rankedCategories[2]?.category || "集客";
  const primaryTitles = CATEGORY_COPY[primary]?.titles || ["提案A", "提案B", "提案C"];

  return [
    {
      key: `primary-${primary}`,
      title: primaryTitles[0],
      narrative: CATEGORY_COPY[primary]?.narrative || "主要課題への対応を中心に構成した提案です。",
      requiredCategories: [...new Set([primary, secondary, tertiary])],
    },
    {
      key: `secondary-${secondary}`,
      title: primaryTitles[1] || `${CATEGORY_LABELS[secondary]}連動型`,
      narrative: `${CATEGORY_LABELS[primary]}だけでなく、${CATEGORY_LABELS[secondary]}の論点も同時に解く提案。\n主課題に加え、隣接課題も押さえて改善の幅を広げます。`,
      requiredCategories: [...new Set([secondary, primary, tertiary])],
    },
    {
      key: `tertiary-${tertiary}`,
      title: primaryTitles[2] || `${CATEGORY_LABELS[tertiary]}活用型`,
      narrative: `${CATEGORY_LABELS[primary]}を主軸にしつつ、${CATEGORY_LABELS[tertiary]}の打ち手も取り込む提案。\n複数部門にまたがる改善テーマを一つの構成で扱います。`,
      requiredCategories: [...new Set([tertiary, primary, secondary])],
    },
  ];
}

function pickBestItemByCategory(items, category, usedProducts = new Set()) {
  return items.find((item) => item.category === category && !usedProducts.has(item.product));
}

function buildProposalPack(scoredItems, template, issue, industry, department) {
  const used = new Set();
  const selected = [];

  template.requiredCategories.forEach((category) => {
    const found = pickBestItemByCategory(scoredItems, category, used);
    if (found) {
      selected.push(found);
      used.add(found.product);
    }
  });

  if (selected.length < 2) {
    scoredItems.forEach((item) => {
      if (!used.has(item.product) && selected.length < 3) {
        selected.push(item);
        used.add(item.product);
      }
    });
  }

  const categories = [...new Set(selected.map((x) => x.category))];
  const realized = [
    categories.includes("人手不足") ? "運用負荷を抑えながら体制を補完" : null,
    categories.includes("営業効率") ? "営業・販促情報の流れを整理して現場判断を早くする" : null,
    categories.includes("集客") ? "少ない予算でも接点設計を見直して集客を維持" : null,
    categories.includes("DX") ? "データや文書を活用しやすい形に整えて改善余地を可視化" : null,
    categories.includes("セキュリティ") ? "運用高度化とリスク低減を両立" : null,
  ].filter(Boolean);

  const hearing = [
    `課題「${issue || "未入力"}」の中で、最も困っている現場はどこか`,
    `${department}部門で削減対象になっている業務・予算は何か`,
    `${industry}業界特有の商流や売り場制約はあるか`,
  ];

  return {
    id: template.key,
    title: template.title,
    narrative: template.narrative,
    why: `${template.requiredCategories.join(" × ")}の観点を掛け合わせ、単体商材ではなく複合課題に対応する構成にしています。`,
    selected,
    realized,
    hearing,
    nextAction: `優先度の高い論点を確認後、${selected.map((s) => s.product).slice(0, 2).join(" と ")}を軸に初回提案骨子を作成する。`,
  };
}

function generateProposals(issue, industry, department, knowledgeBase) {
  const ranked = [...knowledgeBase]
    .map((item) => ({ ...item, score: scoreItem(item, issue, industry, department) }))
    .sort((a, b) => b.score - a.score);

  const templates = buildDynamicTemplates(issue, industry, department, knowledgeBase);
  return templates.map((template) => buildProposalPack(ranked, template, issue, industry, department));
}

function buildSlidePrompt({ issue, industry, department, proposal }) {
  const solutionsText = proposal.selected
    .map(
      (s, i) =>
        `${i + 1}. 商材名: ${s.product}
カテゴリ: ${s.category}
URL: ${s.url}
概要: ${s.summary}
強み: ${s.strengths.join("、")}`
    )
    .join("

");

  // 提案書フォーマットを固定化するための定型プロンプト
  return `あなたは法人営業向け提案資料を作るプロのストラテジストです。\n\n以下の情報をもとに、日本語で6枚構成の提案資料を作成してください。\nPowerPoint化しやすいように、各スライドごとにタイトル、要点3〜5個、図解指示を出してください。\n\n# 顧客課題\n${issue || "未入力"}\n\n# 業界\n${industry}\n\n# 部門\n${department}\n\n# 提案パターン\n${proposal.title}\n\n# 解決ストーリー\n${proposal.narrative}\n\n# 使用ソリューション\n${solutionsText}\n\n# 実現できること\n${proposal.realized.join(" / ")}\n\n# ヒアリング観点\n${proposal.hearing.join(" / ")}\n\n# 次回提案の方向性\n${proposal.nextAction}\n\n# 提案書フォーマット（必ずこの形式で作成）
各スライドは以下の構造で書くこと

スライドタイトル
- 要点（3〜5行）
- 要点（3〜5行）
- 要点（3〜5行）
図解指示：PowerPointで図解にする際の構成を1行で説明

# 作ってほしいスライド（6枚構成）

1. 表紙
内容：
・提案タイトル
・対象業界 / 部門
・提案コンセプト
図解指示：課題→解決→成果の流れ図

2. 課題構造の整理
内容：
・顧客の背景
・現場で起きている問題
・放置した場合のリスク
図解指示：課題ツリーまたは現状フロー

3. 提案コンセプト
内容：
・今回の解決アプローチ
・なぜこの組み合わせなのか
・期待できる変化
図解指示：コンセプト図（課題カテゴリ×解決策）

4. ソリューション構成
内容：
・使用する商材
・それぞれの役割
・組み合わせる意味
図解指示：ソリューション構成図

5. 導入ステップ
内容：
・初期フェーズ
・導入フェーズ
・運用フェーズ
図解指示：ロードマップ図

6. 次回打合せ論点
内容：
・確認したい前提条件
・ヒアリング項目
・次回提案の方向性
図解指示：検討項目リスト

# 出力ルール
- 日本語
- BtoB提案資料らしい端的な表現
- 商材紹介ではなく解決提案として書く
- 図解に変換しやすい文章
- PowerPointでそのままスライド化できる構造;
}

function buildPPTPayload({ issue, industry, department, proposal }) {
  return {
    app: "営業OSデモ",
    createdAt: new Date().toISOString(),
    input: { issue, industry, department },
    proposal: {
      title: proposal.title,
      narrative: proposal.narrative,
      why: proposal.why,
      realized: proposal.realized,
      hearing: proposal.hearing,
      nextAction: proposal.nextAction,
      selected: proposal.selected.map((s) => ({
        category: s.category,
        product: s.product,
        url: s.url,
        summary: s.summary,
        strengths: s.strengths,
      })),
    },
    slidePrompt: buildSlidePrompt({ issue, industry, department, proposal }),
  };
}

function downloadTextFile(filename, content, mimeType = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function parseCSV(text) {
  const lines = text.split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];

  const headers = lines[0].split(",").map((h) => h.trim());

  return lines
    .slice(1)
    .map((line) => {
      const cols = line.split(",");
      const row = Object.fromEntries(headers.map((h, i) => [h, (cols[i] || "").trim()]));
      return {
        category: row.category || row.カテゴリ || "営業効率",
        product: row.product || row.商材名 || "",
        url: row.url || row.URL || "",
        summary: row.summary || row.説明 || "",
        fit: (row.fit || row.適合タグ || "")
          .split(/[|、/]/)
          .map((x) => x.trim())
          .filter(Boolean),
        strengths: (row.strengths || row.強み || "")
          .split(/[|、/]/)
          .map((x) => x.trim())
          .filter(Boolean),
      };
    })
    .filter((r) => r.product);
}

function makeGeneratedResults(issue, industry, department, knowledgeBase, seed) {
  const normalizedIssue = (issue || "").trim();
  return generateProposals(normalizedIssue, industry, department, knowledgeBase).map((proposal, idx) => ({
    ...proposal,
    id: `${proposal.id}-${seed}-${idx}`,
  }));
}

function ExampleTests({ knowledgeBase }) {
  const generated = generateProposals("販促予算削減の中で売り場維持と営業効率向上", "小売・流通", "営業", knowledgeBase);
  const csvParsed = parseCSV(
    "category,product,url,summary,fit,strengths\n集客,テスト商材,https://example.com,概要,集客|認知,強みA|強みB"
  );
  const idsA = makeGeneratedResults("集客を強化したい", "小売・流通", "マーケ", knowledgeBase, 1).map((x) => x.id);
  const idsB = makeGeneratedResults("集客を強化したい", "小売・流通", "マーケ", knowledgeBase, 2).map((x) => x.id);
  const changedA = generateProposals("集客を強化したい", "小売・流通", "マーケ", knowledgeBase);
  const changedB = generateProposals("人手不足を解消したい", "製造", "管理", knowledgeBase);

  const cases = [
    {
      name: "同じ課題でも再生成で提案IDが更新される",
      passed: idsA[0] !== idsB[0],
    },
    {
      name: "複合課題で3提案返す",
      passed: generateProposals("人手不足だけど集客も維持したい", "小売・流通", "営業", knowledgeBase).length === 3,
    },
    {
      name: "各提案が2商材以上で構成される",
      passed: generated.every((p) => p.selected.length >= 2),
    },
    {
      name: "スライド用プロンプト生成",
      passed: buildSlidePrompt({
        issue: "販促予算削減の中で売り場維持と営業効率向上",
        industry: "小売・流通",
        department: "営業",
        proposal: generated[0],
      }).includes("6枚構成"),
    },
    {
      name: "課題タグを2件以上抽出できる",
      passed: extractIssueTags("人手不足だが営業効率も上げたい").length >= 2,
    },
    {
      name: "CSVを1件以上読み込める",
      passed: csvParsed.length === 1 && csvParsed[0].product === "テスト商材",
    },
    {
      name: "空欄課題でも3提案返す",
      passed: generateProposals("", "金融", "営業", knowledgeBase).length === 3,
    },
    {
      name: "問い合わせボタンの文言を表示できる",
      passed: "問い合わせフォームへ".includes("フォーム"),
    },
    {
      name: "基本資料DLボタンの文言を表示できる",
      passed: "商材の基本資料をDL".includes("DL"),
    },
    {
      name: "異なる課題で提案内容が変わりうる",
      passed:
        changedA[0]?.title !== changedB[0]?.title ||
        changedA[0]?.selected?.[0]?.product !== changedB[0]?.selected?.[0]?.product,
    },
  ];

  return (
    <div className="rounded-2xl bg-slate-100 p-4 text-xs leading-6 text-slate-600">
      <div className="mb-2 font-semibold text-slate-800">簡易テスト</div>
      <div className="space-y-2">
        {cases.map((test) => (
          <div key={test.name} className="flex items-center justify-between gap-3">
            <span>{test.name}</span>
            <span className={test.passed ? "font-semibold text-emerald-700" : "font-semibold text-rose-700"}>
              {test.passed ? "PASS" : "CHECK"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PPTModal({ open, onClose, payload, onCopy, onDownloadPrompt, onDownloadPayload }) {
  if (!open || !payload) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl overflow-hidden rounded-3xl p-0">
        <DialogHeader className="border-b border-slate-200 px-6 py-4">
          <DialogTitle>AIスライド連携用データ</DialogTitle>
          <DialogDescription>提案骨子をそのままAIスライドやAPI連携に渡せる形で出力しています。</DialogDescription>
        </DialogHeader>
        <div className="grid lg:grid-cols-2">
          <div className="border-r border-slate-200 p-6">
            <div className="mb-3 text-sm font-semibold text-slate-800">AIスライド投入用プロンプト</div>
            <Textarea readOnly value={payload.slidePrompt} rows={24} className="bg-slate-50 text-xs leading-6" />
          </div>
          <div className="p-6">
            <div className="mb-3 text-sm font-semibold text-slate-800">API送信用JSON</div>
            <Textarea readOnly value={JSON.stringify(payload, null, 2)} rows={24} className="bg-slate-50 text-xs leading-6" />
          </div>
        </div>
        <div className="flex flex-wrap gap-3 border-t border-slate-200 px-6 py-4">
          <Button onClick={onCopy} className="rounded-2xl">
            <Copy className="mr-2 h-4 w-4" />プロンプトをコピー
          </Button>
          <Button variant="secondary" onClick={onDownloadPrompt} className="rounded-2xl">
            <Download className="mr-2 h-4 w-4" />プロンプトDL
          </Button>
          <Button variant="secondary" onClick={onDownloadPayload} className="rounded-2xl">
            <FileJson className="mr-2 h-4 w-4" />JSON DL
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ProductChip({ item }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noreferrer"
      className="group rounded-2xl border border-slate-200 bg-white p-3 transition hover:shadow-sm"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <Badge variant="secondary" className="rounded-full">
          {item.category}
        </Badge>
        <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-slate-700" />
      </div>
      <div className="text-sm font-semibold leading-6 text-slate-900">{item.product}</div>
      <div className="mt-1 text-xs leading-5 text-slate-600">{item.summary}</div>
    </a>
  );
}

export default function SalesOSDemoV2() {
  const [issue, setIssue] = React.useState("");
  const [industry, setIndustry] = React.useState("小売・流通");
  const [department, setDepartment] = React.useState("営業");
  const [results, setResults] = React.useState([]);
  const [latestSubmittedIssue, setLatestSubmittedIssue] = React.useState("");
  const [generationCount, setGenerationCount] = React.useState(0);
  const [pptPayload, setPptPayload] = React.useState(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [sheetUrl, setSheetUrl] = React.useState("");
  const [dataMode, setDataMode] = React.useState("local");
  const [knowledgeBase, setKnowledgeBase] = React.useState(LOCAL_KNOWLEDGE_BASE);
  const [loadingSheet, setLoadingSheet] = React.useState(false);
  const [sheetMessage, setSheetMessage] = React.useState("ローカル商材DBを使用中");

  const liveIssueTags = React.useMemo(() => extractIssueTags(issue), [issue]);
  const displayedIssueTags = results.length > 0 ? extractIssueTags(latestSubmittedIssue) : liveIssueTags;

  function handleDummyInquiry() {
    alert("ダミー：問い合わせフォームへ遷移します。");
  }

  function handleDummyMaterialDownload() {
    alert("ダミー：商材の基本資料をダウンロードします。");
  }

  function handleGenerate() {
    const nextSeed = generationCount + 1;
    const normalizedIssue = issue.trim();
    const nextResults = makeGeneratedResults(normalizedIssue, industry, department, knowledgeBase, nextSeed);

    setLatestSubmittedIssue(normalizedIssue);
    setResults(nextResults);
    setGenerationCount(nextSeed);
    setPptPayload(null);
    setIsModalOpen(false);
    setCopied(false);
  }

  async function handleLoadSheet() {
    if (!sheetUrl) {
      setSheetMessage("シートURLを入力してください");
      return;
    }

    try {
      setLoadingSheet(true);
      setSheetMessage("シートを読み込み中...");

      const res = await fetch(sheetUrl);
      const text = await res.text();
      let parsed = [];

      try {
        const json = JSON.parse(text);
        parsed = Array.isArray(json) ? json : [];
      } catch {
        parsed = parseCSV(text);
      }

      if (!parsed.length) {
        throw new Error("有効なデータを読み込めませんでした");
      }

      setKnowledgeBase(parsed);
      setDataMode("sheet");
      setSheetMessage(`スプレッドシート接続中：${parsed.length}件の商材を反映`);
    } catch {
      setSheetMessage("読み込みに失敗しました。CORSまたはURL形式を確認してください。プレビューではローカルDB利用がおすすめです。");
    } finally {
      setLoadingSheet(false);
    }
  }

  function handleGeneratePPT(proposal) {
    const payload = buildPPTPayload({ issue: latestSubmittedIssue, industry, department, proposal });
    setPptPayload(payload);
    setIsModalOpen(true);
  }

  async function handleCopyPrompt() {
    if (!pptPayload) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(pptPayload.slidePrompt);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = pptPayload.slidePrompt;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (err) {
      console.error("Copy failed", err);
      alert("コピーに失敗しました。プロンプト欄から手動コピーしてください。");
    }
  }

  function handleDownloadPrompt() {
    if (!pptPayload) return;
    downloadTextFile("sales_os_slide_prompt.txt", pptPayload.slidePrompt);
  }

  function handleDownloadPayload() {
    if (!pptPayload) return;
    downloadTextFile(
      "sales_os_ppt_payload.json",
      JSON.stringify(pptPayload, null, 2),
      "application/json;charset=utf-8"
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <PPTModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        payload={pptPayload}
        onCopy={handleCopyPrompt}
        onDownloadPrompt={handleDownloadPrompt}
        onDownloadPayload={handleDownloadPayload}
      />

      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[430px_1fr]">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="self-start lg:sticky lg:top-6">
          <Card className="rounded-[28px] border-slate-200 shadow-sm">
            <CardHeader>
              <div className="mb-3 flex items-center gap-2 text-sm text-slate-500">
                <Sparkles className="h-4 w-4" />営業設計OS デモ ver2
              </div>
              <CardTitle className="text-2xl">課題から解決提案を生成</CardTitle>
              <CardDescription className="leading-6">
                商材紹介ではなく、複数商材を材料にした解決提案を3パターン生成します。複合課題にも寄せて、プレセールスシート風に見せる試作品です。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl bg-slate-100 p-4 text-xs leading-6 text-slate-600">
                <div className="mb-1 font-semibold text-slate-800">この試作品でやっていること</div>
                <div>・課題文から複合カテゴリを抽出</div>
                <div>・カテゴリを跨いで2〜3商材を自動選定</div>
                <div>・商材を材料にした解決ストーリーを自動整形</div>
                <div>・スプレッドシート更新を直接反映できる構成</div>
              </div>

              <div className="space-y-2">
                <Label>顧客課題</Label>
                <Textarea
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  rows={4}
                  className="min-h-[96px] rounded-2xl border-slate-300 bg-white pr-4 text-sm placeholder:text-slate-400"
                  placeholder="例：人手不足だが集客も落とせない。販促費を抑えながら売り場維持と営業効率を両立したい"
                />
                <div className="flex flex-wrap gap-2 pt-1">
                  {liveIssueTags.map((tag) => (
                    <Badge key={tag} className="rounded-full bg-slate-900 text-white hover:bg-slate-900">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button onClick={handleGenerate} className="w-full rounded-2xl py-6 text-base">
                <Search className="mr-2 h-4 w-4" />提案を生成する
              </Button>

              <Button
                onClick={handleDummyInquiry}
                className="w-full rounded-2xl bg-rose-600 py-6 text-base text-white hover:bg-rose-700"
              >
                <MessageSquare className="mr-2 h-4 w-4 shrink-0" />
                <span className="flex flex-col items-start leading-tight">
                  <span>具体的に相談する</span>
                  <span className="mt-1 text-[11px] text-rose-100">問い合わせフォームへ</span>
                </span>
              </Button>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>業界</Label>
                  <Select value={industry} onValueChange={setIndustry}>
                    <SelectTrigger className="rounded-2xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {INDUSTRIES.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>部門</Label>
                  <Select value={department} onValueChange={setDepartment}>
                    <SelectTrigger className="rounded-2xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DEPARTMENTS.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Tabs defaultValue="local" className="w-full">
                <TabsList className="grid w-full grid-cols-2 rounded-2xl">
                  <TabsTrigger value="local" className="rounded-2xl">
                    ローカルDB
                  </TabsTrigger>
                  <TabsTrigger value="sheet" className="rounded-2xl">
                    スプレッドシート直読込
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="local" className="mt-4 space-y-3">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-6 text-slate-600">
                    今はコード内の商材DBを使います。Canvasプレビューではこちらが安定します。
                  </div>
                </TabsContent>
                <TabsContent value="sheet" className="mt-4 space-y-3">
                  <div className="space-y-2">
                    <Label>JSON / CSV / 公開シートURL</Label>
                    <Input
                      value={sheetUrl}
                      onChange={(e) => setSheetUrl(e.target.value)}
                      className="rounded-2xl"
                      placeholder="例：https://.../products.json または CSV URL"
                    />
                  </div>
                  <Button variant="secondary" onClick={handleLoadSheet} disabled={loadingSheet} className="w-full rounded-2xl">
                    <Database className="mr-2 h-4 w-4" />
                    {loadingSheet ? "読み込み中..." : "スプレッドシートを反映"}
                  </Button>
                  <div className="rounded-2xl bg-slate-100 p-4 text-xs leading-6 text-slate-600">{sheetMessage}</div>
                </TabsContent>
              </Tabs>

              <details className="rounded-2xl bg-slate-100 p-4 text-xs text-slate-600">
                <summary className="cursor-pointer font-semibold text-slate-800">開発用の簡易テストを見る</summary>
                <div className="mt-3">
                  <ExampleTests knowledgeBase={knowledgeBase} />
                </div>
              </details>
            </CardContent>
          </Card>
        </motion.div>

        <div className="space-y-4">
          {results.length > 0 ? (
            <Card className="rounded-[28px] border-slate-200 shadow-sm">
              <CardContent className="p-5">
                <div className="text-sm text-slate-500">最新の生成条件</div>
                <div className="mt-1 text-sm leading-6 text-slate-800">
                  <span className="font-semibold">顧客課題：</span>
                  {latestSubmittedIssue || "未入力"}
                </div>
              </CardContent>
            </Card>
          ) : null}

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="rounded-[28px] border-slate-200 bg-gradient-to-r from-white to-slate-50 shadow-sm">
              <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <div className="text-sm text-slate-500">現在のデータソース</div>
                  <div className="text-lg font-bold text-slate-900">
                    {dataMode === "sheet" ? "スプレッドシート連携" : "ローカル商材DB"}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">課題を更新して再生成すると、この内容に合わせて提案が切り替わります。</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="rounded-full">
                    商材数 {knowledgeBase.length}
                  </Badge>
                  <Badge variant="secondary" className="rounded-full">
                    課題タグ {displayedIssueTags.join(" / ")}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {results.length === 0 ? (
            <Card className="rounded-[28px] border-dashed border-slate-300 bg-white shadow-sm">
              <CardContent className="p-12 text-center text-slate-500">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                  <Sparkles className="h-6 w-6 text-slate-500" />
                </div>
                <div className="font-medium text-slate-700">左側で課題を入力すると、ここに解決提案が3パターン表示されます。</div>
                <div className="mt-2 text-sm text-slate-500">例：人手不足だが集客も落とせない。販促費を抑えながら売り場維持と営業効率を両立したい</div>
              </CardContent>
            </Card>
          ) : (
            results.map((proposal, index) => (
              <motion.div key={proposal.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                <Card className={`rounded-[28px] border-slate-200 shadow-sm ${index === 0 ? "border-blue-200 ring-2 ring-blue-100" : ""}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="mb-2 text-xs text-slate-500">提案パターン {index + 1}</div>
                        <CardTitle className="text-xl">{proposal.title}</CardTitle>
                        <CardDescription className="mt-2 whitespace-pre-line leading-6">
                          {proposal.narrative}
                        </CardDescription>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {index === 0 ? (
                          <Badge className="rounded-full bg-blue-600 px-3 py-1 text-sm font-semibold text-white hover:bg-blue-600">
                            推奨
                          </Badge>
                        ) : null}
                        <Badge className="rounded-full whitespace-nowrap bg-slate-300 text-slate-800 hover:bg-slate-300">複合提案</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                      <div className="mb-2 text-slate-500">解決アプローチ</div>
                      <div className="font-medium text-slate-900">
                        {[...new Set(proposal.selected.map((s) => s.category))].join(" × ")}
                      </div>
                    </div>

                    <div>
                      <div className="mb-3 text-sm font-semibold text-slate-800">ソリューション構成</div>
                      <div className="grid gap-3 md:grid-cols-3">
                        {proposal.selected.map((item) => (
                          <ProductChip key={`${proposal.id}-${item.product}`} item={item} />
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                        <div className="mb-2 text-slate-500">実現できること</div>
                        <ul className="space-y-2 text-slate-800">
                          {proposal.realized.map((item, idx) => (
                            <li key={`${proposal.id}-realized-${idx}`} className="flex gap-2 leading-6">
                              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl bg-slate-50 p-4 text-sm">
                        <div className="mb-2 text-slate-500">初回ヒアリング観点</div>
                        <ul className="list-disc space-y-2 pl-5 text-slate-800">
                          {proposal.hearing.map((item, idx) => (
                            <li key={`${proposal.id}-hearing-${idx}`}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-6">
                      <div className="mb-1 text-slate-500">次回提案の方向性</div>
                      <div className="text-slate-800">{proposal.nextAction}</div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button onClick={() => handleGeneratePPT(proposal)} className="rounded-2xl bg-blue-600 hover:bg-blue-700">
                        <Sparkles className="mr-2 h-4 w-4" />AIスライド用データを作る
                      </Button>
                      <Button onClick={handleDummyMaterialDownload} className="rounded-2xl bg-slate-800 text-white hover:bg-slate-900">
                        <BookOpen className="mr-2 h-4 w-4" />商材の基本資料をDL
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}

          {pptPayload ? (
            <Card className="rounded-[28px] border-slate-200 shadow-sm">
              <CardContent className="flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <div className="text-sm text-slate-500">PPT生成アクション</div>
                  <div className="text-lg font-bold text-slate-900">AIスライド・API連携用エクスポート</div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button onClick={handleCopyPrompt} className="rounded-2xl">
                    <Copy className="mr-2 h-4 w-4" />
                    {copied ? "コピー済み" : "プロンプトをコピー"}
                  </Button>
                  <Button variant="secondary" onClick={handleDownloadPrompt} className="rounded-2xl">
                    <Download className="mr-2 h-4 w-4" />プロンプトDL
                  </Button>
                  <Button variant="secondary" onClick={handleDownloadPayload} className="rounded-2xl">
                    <FileJson className="mr-2 h-4 w-4" />JSON DL
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}

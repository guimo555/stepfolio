const SITE_CONFIG = {
  edgeStoreUrl: 'https://microsoftedge.microsoft.com/addons/detail/aacmgdadjccjjhgcledioofffalmlphf',
  checkoutGlobal: 'https://guimofu.gumroad.com/l/stepfolio-pro',
  checkoutCn: 'https://afdian.com/a/guimo555',
  supportUrl: 'https://github.com/guimo555/stepfolio/issues',
};

const COPY = {
  en: {
    brand: 'StepFolio',
    navFeatures: 'Features',
    navBlurTool: 'Blur Tool',
    navSopTool: 'SOP Builder',
    navCompare: 'vs Scribe',
    navPricing: 'Pricing',
    navPrivacy: 'Privacy',
    heroPill: '100% Local · Zero Cloud Upload · One-Time Purchase',
    heroTitle: 'Turn browser clicks into editorial SOP guides — without paying $29/mo.',
    heroSub: 'Record any web workflow in one click. Auto-blur sensitive PII, highlight steps with Smart Spotlight Zoom, and export offline to Interactive HTML, Branded PDF, Long PNG, Markdown ZIP, or Word.',
    ctaInstallHero: 'Install Free on Edge Add-ons',
    ctaPrimary: 'Get Pro — $9.9 Lifetime',
    ctaDemo: 'Try Interactive Preview ↓',
    trust1: '✓ Works on Chrome & Edge',
    trust2: '✓ Zero account required',
    trust3: '✓ 100% offline license key',
    demoBar: 'Interactive Output Preview',
    demoStepTitle: 'Click "Export Monthly PDF Pack" in Billing',
    featTitle: 'Built for teams who care about privacy & clean docs',
    f1Title: 'Auto-Privacy PII Shield',
    f1Desc: 'Automatically detects emails, phone numbers, card digits, password inputs, and API tokens on screen and blurs them locally before export.',
    f2Title: 'Smart Spotlight Zoom',
    f2Desc: 'Auto-crops and frames your clicked button with a numbered ring so readers never squint at tiny full-screen dumps.',
    f3Title: '5-in-1 Offline Exporters',
    f3Desc: 'Export Interactive HTML (with TOC & dark mode), Branded PDF, Long Infographic PNG, Markdown + Images ZIP, and Word (.doc).',
    f4Title: 'Zero Cloud. Zero Telemetry.',
    f4Desc: "All screenshots live strictly inside your browser's local IndexedDB. Safe for internal admin panels, finance, HR, and client systems.",
    f5Title: 'Full Studio Annotator',
    f5Desc: 'Draw mosaic blur rectangles, highlight boxes, directional arrows, text callouts, reorder steps, and insert tip callout cards.',
    f6Title: 'True Lifetime Ownership',
    f6Desc: 'Verified offline via ECDSA P-256 cryptography. No login wall, no seat tax, no surprise renewal bills — ever.',
    cmpTitle: 'Stop paying $276+/year to document your own browser clicks',
    cmpColFeature: 'Feature',
    cmpPrice: 'Price',
    cmpOurPrice: '$9.9 / ¥39 once (Lifetime)',
    cmpData: 'Where screenshots go',
    cmpOurData: '100% Local Browser Storage',
    cmpTheirData: 'Uploaded to third-party cloud',
    cmpExport: 'PDF, HTML, PNG, Markdown ZIP, Word',
    cmpYes: 'Included offline',
    cmpGated: 'Locked behind paid seats',
    cmpRedaction: 'Auto-PII Redaction & Blur',
    cmpEnterprise: 'Often Enterprise tier only',
    cmpAccount: 'Account & Login Required',
    cmpNo: 'None',
    cmpRequired: 'Mandatory',
    priceTitle: 'Simple, fair one-time pricing',
    freePlan: 'Free',
    freeSub: 'Generous local recorder for everyday guides.',
    freeF1: 'Unlimited recordings & local guides',
    freeF2: 'Manual blur, highlight box, arrow & callout',
    freeF3: 'Interactive HTML & Copy Markdown (up to 12 steps)',
    freeF4: '100% local privacy, zero account',
    freeCta: 'Install Free on Edge Add-ons',
    proPopular: 'LIFETIME DEAL',
    proPrice: '$9.9',
    proOnce: 'one-time',
    proSub: 'Unlock everything forever with an offline license key.',
    proF1: 'Unlimited steps per exported guide',
    proF2: 'All 5 formats: HTML, PDF, Long PNG, Markdown ZIP & Word',
    proF3: 'One-click Auto-PII Privacy Shield & Smart Spotlight Zoom',
    proF4: 'Custom Company Logo, Accent Color & Remove Watermark',
    proF5: 'Offline ECDSA license key — instant delivery',
    buyGlobal: 'Buy Global ($9.9 · Gumroad)',
    buyCn: '国内买断 (¥39 · 爱发电)',
  },
  zh: {
    brand: 'StepFolio 步册',
    navFeatures: '核心功能',
    navBlurTool: '在线打码器',
    navSopTool: 'SOP 生成器',
    navCompare: '对比 Scribe',
    navPricing: '买断价格',
    navPrivacy: '隐私政策',
    heroPill: '100% 纯本地运行 · 零云端上传 · 一次买断',
    heroTitle: '一键把网页点击变成精美图文操作指南，告别 ¥200/月 订阅。',
    heroSub: '点击浏览器插件即可自动录屏抓步骤。内置一键隐私打码、点击焦点放大，纯离线导出交互式 HTML、品牌 PDF、杂志风长图 PNG、Markdown ZIP 和 Word 文档。',
    ctaInstallHero: '免费安装 Edge 官方商店插件',
    ctaPrimary: '买断 Pro — ¥39 / $9.9',
    ctaDemo: '体验实时交互预览 ↓',
    trust1: '✓ 支持 Chrome 与 Edge',
    trust2: '✓ 无需注册登录',
    trust3: '✓ 离线加密授权码永久生效',
    demoBar: '实时输出效果交互演示',
    demoStepTitle: '在账单页点击「Export Monthly PDF Pack」',
    featTitle: '专为重视数据隐私与文档质感的人打造',
    f1Title: '自动隐私脱敏护盾',
    f1Desc: '自动扫描并定位页面里的邮箱、手机号、银行卡号、密码框与 API 密钥，本地一键打码后再导出。',
    f2Title: '点击焦点智能放大',
    f2Desc: '自动围绕点击按钮智能裁切放大并标注序号光圈，读者再也不用眯着眼睛找按钮。',
    f3Title: '5 合 1 全格式离线导出',
    f3Desc: '支持单文件交互式 HTML、防断页品牌 PDF、微信/小红书长图 PNG、Markdown+图片 ZIP 及 Word 文档。',
    f4Title: '零云端 · 零数据回传',
    f4Desc: '所有截图仅存于本机浏览器 IndexedDB。公司内部后台、财务、HR、客户系统均可放心录制。',
    f5Title: '完整本地标注工作室',
    f5Desc: '内置马赛克打码、高亮框、箭头、文字气泡、步骤排序和提示卡片，一套工具全搞定。',
    f6Title: '真正的买断制永久使用',
    f6Desc: '采用 ECDSA P-256 离线非对称加密校验，无账号体系、不按人头收费、永不自动续费。',
    cmpTitle: '别再为记录自己的点击花 ¥2,000/年',
    cmpColFeature: '对比项',
    cmpPrice: '价格',
    cmpOurPrice: '¥39 / $9.9 一次买断永久使用',
    cmpData: '截图数据去向',
    cmpOurData: '100% 保留在本机浏览器',
    cmpTheirData: '强制上传至海外第三方云端',
    cmpExport: 'PDF / HTML / 长图 / Markdown ZIP / Word',
    cmpYes: '全格式离线包含',
    cmpGated: '基础导出锁在高价付费版',
    cmpRedaction: '自动识别隐私打码',
    cmpEnterprise: '通常仅限昂贵企业版',
    cmpAccount: '强制注册登录',
    cmpNo: '不需要',
    cmpRequired: '必须登录',
    priceTitle: '透明公平的一次性买断价',
    freePlan: '免费版',
    freeSub: '日常记录操作步骤，免费额度很慷慨。',
    freeF1: '不限录制次数与本地保存份数',
    freeF2: '支持手动打码、高亮框、箭头与文字标注',
    freeF3: '支持导出交互式 HTML 与复制 Markdown（限 12 步）',
    freeF4: '100% 纯本地运行，免注册',
    freeCta: '免费安装 Edge 官方商店插件',
    proPopular: '终身买断',
    proPrice: '¥39',
    proOnce: '一次付费 · 永久有效',
    proSub: '收到离线授权码，立即解锁全部专业功能。',
    proF1: '单份指南导出不限步骤数',
    proF2: '全部 5 种格式：HTML、PDF、长图 PNG、Markdown ZIP、Word',
    proF3: '一键自动隐私脱敏打码 + 点击焦点智能放大',
    proF4: '去除水印，支持上传企业 Logo 与自定义主题色',
    proF5: 'ECDSA 离线加密授权码 · 付款后自动发货',
    buyGlobal: '海外买断 ($9.9 · Gumroad)',
    buyCn: '国内买断 (¥39 · 爱发电)',
  },
};

let lang = (navigator.language || 'en').toLowerCase().startsWith('zh') ? 'zh' : 'en';
let blurOn = true;
let zoomOn = false;

function renderLang() {
  const dict = COPY[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });
  document.getElementById('langSwitch').textContent = lang === 'zh' ? 'EN' : '中文';
  updateDemoBtns();
}

function updateDemoBtns() {
  const b = document.getElementById('demoBlurBtn');
  const z = document.getElementById('demoZoomBtn');
  b.textContent = lang === 'zh' ? `隐私打码：${blurOn ? '开' : '关'}` : `Auto-Blur PII: ${blurOn ? 'ON' : 'OFF'}`;
  z.textContent = lang === 'zh' ? `焦点放大：${zoomOn ? '开' : '关'}` : `Spotlight Zoom: ${zoomOn ? 'ON' : 'OFF'}`;
  b.classList.toggle('active', blurOn);
  z.classList.toggle('active', zoomOn);
}

document.getElementById('langSwitch').addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  renderLang();
});

document.getElementById('demoBlurBtn').addEventListener('click', () => {
  blurOn = !blurOn;
  document.getElementById('piiEmail').classList.toggle('blurred', blurOn);
  document.getElementById('piiCard').classList.toggle('blurred', blurOn);
  updateDemoBtns();
});

document.getElementById('demoZoomBtn').addEventListener('click', () => {
  zoomOn = !zoomOn;
  document.getElementById('mockScreen').classList.toggle('zoomed', zoomOn);
  updateDemoBtns();
});

document.getElementById('ctaInstallHero').href = SITE_CONFIG.edgeStoreUrl;
document.getElementById('ctaInstallFree').href = SITE_CONFIG.edgeStoreUrl;
document.getElementById('ctaBuyGlobal').href = SITE_CONFIG.checkoutGlobal;
document.getElementById('ctaBuyCn').href = SITE_CONFIG.checkoutCn;
document.getElementById('supportLink').href = SITE_CONFIG.supportUrl;

renderLang();

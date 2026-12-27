import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { footerSnapshot } from './footer-snapshot.mjs';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/(.:)/, '$1');
const DIST = join(ROOT, 'dist');
const ORIGIN = 'https://crw.warpnav.com';
const current = JSON.parse(readFileSync(join(ROOT, 'public/data/current.json'), 'utf8'));
const history = JSON.parse(readFileSync(join(ROOT, 'public/data/history.json'), 'utf8'));
const seoMetadata = JSON.parse(readFileSync(join(ROOT, 'src/seo-metadata.json'), 'utf8'));

const locales = {
  en: {
    lang: 'en', intl: 'en-US', timeZone: 'UTC',
    homeTitle: seoMetadata.en.home.title, historyTitle: seoMetadata.en.history.title,
    homeDescription: seoMetadata.en.home.description, historyDescription: seoMetadata.en.history.description,
    expected: 'Reset expected around', bankedExpected: 'Banked reset expected around', bankedReached: 'Expected banked-reset availability time reached', bankedPending: "One banked reset announced", bankedObserved: "Thursday banked reset received", reached: 'The announced reset time has passed',
    rolloutHeadline: 'Some users report resets', confirmedResetHeadline: 'Usage reset has landed', confirmedDateHeadline: 'Tibo confirms a Tuesday reset', untimedHintHeadline: 'A new usage reset announced',
    source: 'Original public source', updated: 'Last human update', historyIntro: 'Past public reset posts and their converted times.',
  },
  'zh-CN': {
    lang: 'zh-CN', intl: 'zh-CN', timeZone: 'Asia/Shanghai',
    homeTitle: seoMetadata['zh-CN'].home.title, historyTitle: seoMetadata['zh-CN'].history.title,
    homeDescription: seoMetadata['zh-CN'].home.description, historyDescription: seoMetadata['zh-CN'].history.description,
    expected: '预计', bankedExpected: '储备重置机会预计于', bankedReached: '储备重置机会的预计到账时间已到', bankedPending: "一次储备重置已预告", bankedObserved: "周四储备重置已到账", reached: '预告重置时间已到', source: '公开原始来源', updated: '本站人工更新', historyIntro: '过往公开重置消息及其时间换算记录。',
    rolloutHeadline: '部分账号额度已重置', confirmedResetHeadline: '额度重置已落地', confirmedDateHeadline: 'Tibo 确认周二进行重置', untimedHintHeadline: '新一轮额度重置已宣布',
  },
  'zh-TW': {
    lang: 'zh-TW', intl: 'zh-TW', timeZone: 'Asia/Taipei',
    homeTitle: seoMetadata['zh-TW'].home.title, historyTitle: seoMetadata['zh-TW'].history.title,
    homeDescription: seoMetadata['zh-TW'].home.description, historyDescription: seoMetadata['zh-TW'].history.description,
    expected: '預計', bankedExpected: '儲備重置機會預計於', bankedReached: '儲備重置機會的預計到帳時間已到', bankedPending: "一次儲備重置已預告", bankedObserved: "週四儲備重置已到帳", reached: '預告重置時間已到', source: '公開原始來源', updated: '本站人工更新', historyIntro: '過往公開重置消息及其時間換算記錄。',
    rolloutHeadline: '部分帳號額度已重置', confirmedResetHeadline: '額度重置已落地', confirmedDateHeadline: 'Tibo 確認週二進行重置', untimedHintHeadline: '新一輪額度重置已宣布',
  },
};

function routePath(locale, kind) {
  if (locale === 'en') return kind === 'history' ? '/history/' : '/';
  return `/${locale}/${kind === 'history' ? 'history/' : ''}`;
}

const routes = Object.keys(locales).flatMap((locale) => [
  { locale, kind: 'home', path: routePath(locale, 'home'), file: locale === 'en' ? join(DIST, 'index.html') : join(DIST, locale, 'index.html') },
  { locale, kind: 'history', path: routePath(locale, 'history'), file: locale === 'en' ? join(DIST, 'history/index.html') : join(DIST, locale, 'history/index.html') },
]);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function displayDate(value, locale) {
  const config = locales[locale];
  return new Intl.DateTimeFormat(config.intl, {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
    hour12: false, timeZone: config.timeZone, timeZoneName: 'short',
  }).format(new Date(value)).replace(/GMT/g, 'UTC');
}

function confirmedHeadline(locale) {
  const day = (current.previousAnnouncement?.text ?? current.announcement?.text)?.match(/^Day\s+(\d+)\//)?.[1];
  if (current.confirmationBasis === 'owner_observed' || day) {
    return { en: `${day ? `Day ${day} ` : ''}usage reset has landed`, 'zh-CN': `${day ? `第 ${day} 天` : ''}额度重置已落地`, 'zh-TW': `${day ? `第 ${day} 天` : ''}額度重置已落地` }[locale];
  }
  const copy = locales[locale];
  const config = locales[locale];
  const hasLandingTime = Boolean(current.resetAt);
  const timestamp = new Intl.DateTimeFormat(config.intl, {
    year: 'numeric', month: locale === 'en' ? 'short' : 'numeric', day: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: false, timeZone: config.timeZone,
  }).format(new Date(current.resetAt ?? current.announcement.postedAt));
  if (locale === 'en') return `${timestamp} UTC ${hasLandingTime ? 'landed' : 'confirmed'}: ${copy.confirmedResetHeadline}`;
  return `${timestamp} ${hasLandingTime ? '落地' : locale === 'zh-TW' ? '確認' : '确认'}：${copy.confirmedResetHeadline}`;
}

const hasBankedConfirmation = current.kind === 'banked_reset' && current.status === 'confirmed'
  && !current.resetAt && Boolean(current.announcement) && !current.observationBasis;
const bankedConfirmedHeadline = {
  en: 'Compensation banked reset is available',
  'zh-CN': '补偿储备重置已到账',
  'zh-TW': '補償儲備重置已到帳',
};

function currentHeadline(locale) {
  const copy = locales[locale];
  if (current.deadlineConfirmed) {
    if (Date.now() >= Date.parse(current.resetAt)) return { en: 'Deadline reached · awaiting confirmation', 'zh-CN': '截止时间已到，待确认', 'zh-TW': '截止時間已到，待確認' }[locale];
    const deadline = displayDate(current.resetAt, locale);
    return { en: `Codex reset due by ${deadline}`, 'zh-CN': `Codex 额度重置预告，截止时间为 ${deadline}`, 'zh-TW': `Codex 額度重置預告，截止時間為 ${deadline}` }[locale];
  }
  if (current.deadlineEstimated) {
    if (Date.now() >= Date.parse(current.resetAt)) return { en: 'Estimated deadline reached · awaiting confirmation', 'zh-CN': '预计截止时间已到，待确认', 'zh-TW': '預計截止時間已到，待確認' }[locale];
    const day = current.announcement?.text.match(/^Day\s+(\d+)\//)?.[1];
    return { en: day ? `Day ${day} usage reset announced` : 'Usage reset announced', 'zh-CN': `${day ? `第 ${day} 天` : ''}额度重置已预告`, 'zh-TW': `${day ? `第 ${day} 天` : ''}額度重置已預告` }[locale];
  }
  if (current.kind === 'reset_confirmed' && current.announcement) return confirmedHeadline(locale);
  if (current.kind === 'rollout_observed') return copy.rolloutHeadline;
  if (current.dateConfirmed && current.resetAt && Date.now() < Date.parse(current.resetAt)) return copy.confirmedDateHeadline;
  if (current.kind === 'banked_reset') {
    if (current.observationBasis === 'user_report') return {"en":"DevDay banked reset is here","zh-CN":"DevDay 储备重置来了","zh-TW":"DevDay 儲備重置來了"}[locale];
    if (current.observationBasis === 'owner_account') return copy.bankedObserved;
    if (hasBankedConfirmation) return bankedConfirmedHeadline[locale];
    if (!current.resetAt) return copy.bankedPending;
    if (Date.now() >= Date.parse(current.resetAt)) return copy.bankedReached;
    const time = displayDate(current.resetAt, locale);
    return locale === 'en' ? `${copy.bankedExpected} ${time}` : `${copy.bankedExpected} ${time} ${locale === 'zh-TW' ? '左右到帳' : '左右到账'}`;
  }
  if (current.kind === 'reset' && current.status === 'monitoring' && !current.resetAt && current.announcement) return copy.untimedHintHeadline;
  if (!current.resetAt) return locale === 'en' ? 'Watching for the next Codex reset' : locale === 'zh-CN' ? '正在等待下一次 Codex 重置消息' : '正在等待下一次 Codex 重置消息';
  if (Date.now() >= Date.parse(current.resetAt)) return copy.reached;
  const time = displayDate(current.resetAt, locale);
  if (locale === 'en') return `${copy.expected} ${time}`;
  return `${copy.expected} ${time} 左右重置`;
}

function snapshot(route) {
  const copy = locales[route.locale];
  const guidesPath = route.locale === 'en' ? '/guides/' : `/${route.locale}/guides/`;
  const guidesLabel = { en: 'News & guides', 'zh-CN': '资讯指南', 'zh-TW': '資訊指南' }[route.locale];
  const languageLinks = Object.entries(locales).map(([code, value]) => `<a href="${routePath(code, route.kind)}" lang="${value.lang}">${code}</a>`).join(' · ') + ` · <a href="${guidesPath}">${guidesLabel}</a>`;
  if (route.kind === 'home') {
    const source = current.announcement;
    return `<main id="content" class="seo-snapshot"><header><p>Codex Reset Watch</p><h1>${escapeHtml(currentHeadline(route.locale))}</h1><p>${escapeHtml(copy.homeDescription)}</p></header>${current.resetAt ? `<p><time datetime="${escapeHtml(current.resetAt)}">${escapeHtml(displayDate(current.resetAt, route.locale))}</time></p>` : ''}${source ? `<section><h2>${escapeHtml(copy.source)}</h2><blockquote cite="${escapeHtml(source.url)}" lang="en">${escapeHtml(source.sourceExcerpt || source.text)}</blockquote><p><a href="${escapeHtml(source.url)}">Tibo (@thsottiaux) on X</a></p></section>` : ''}<p>${escapeHtml(copy.updated)}: <time datetime="${escapeHtml(current.updatedAt)}">${escapeHtml(displayDate(current.updatedAt, route.locale))}</time></p><nav aria-label="Languages">${languageLinks}</nav></main>`;
  }
  const items = history.map((record) => `<li><article id="${escapeHtml(record.id)}"><h2><time datetime="${escapeHtml(record.targetAt)}">${escapeHtml(displayDate(record.targetAt, route.locale))}</time></h2><blockquote cite="${escapeHtml(record.announcement.url)}" lang="en">${escapeHtml(record.announcement.sourceExcerpt || record.announcement.text)}</blockquote><a href="${escapeHtml(record.announcement.url)}">Tibo (@thsottiaux) on X</a></article></li>`).join('');
  return `<main id="content" class="seo-snapshot"><header><p>Codex Reset Watch</p><h1>${escapeHtml(copy.historyTitle)}</h1><p>${escapeHtml(copy.historyDescription)}</p></header><ol>${items}</ol><nav aria-label="Languages">${languageLinks}</nav></main>`;
}

function structuredData(route) {
  const copy = locales[route.locale];
  const url = `${ORIGIN}${route.path}`;
  const website = {
    '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'Codex Reset Watch',
    description: seoMetadata.en.home.description,
    inLanguage: ['en', 'zh-CN', 'zh-TW'], isAccessibleForFree: true,
    publisher: { '@type': 'Organization', name: 'WarpNav', url: 'https://warpnav.com/' },
    sameAs: ['https://github.com/Sunzenki/codex-reset-watch'],
  };
  const webpage = {
    '@type': route.kind === 'history' ? 'CollectionPage' : 'WebPage', '@id': `${url}#webpage`, url,
    name: route.kind === 'history' ? copy.historyTitle : copy.homeTitle,
    description: route.kind === 'history' ? copy.historyDescription : copy.homeDescription,
    inLanguage: copy.lang, isPartOf: { '@id': `${ORIGIN}/#website` }, isAccessibleForFree: true,
    dateModified: route.kind === 'history' ? history.reduce((latest, item) => item.recordedAt > latest ? item.recordedAt : latest, history[0]?.recordedAt ?? current.updatedAt) : current.updatedAt,
  };
  if (route.kind === 'home' && current.announcement) {
    webpage.citation = current.announcement.url;
    webpage.mainEntity = {
      '@type': 'CreativeWork',
      name: current.kind === 'reset_confirmed' ? 'Latest confirmed Codex usage reset'
        : current.kind === 'rollout_observed' ? 'Latest Codex rate-limit rollout update'
        : hasBankedConfirmation ? 'Banked reset availability confirmed'
        : current.kind === 'banked_reset' ? current.observationBasis ? 'Banked reset availability observation' : 'Current banked-reset announcement'
        : current.status === 'monitoring' && !current.resetAt ? 'Latest announced Codex usage reset' : 'Current Codex reset estimate',
      datePublished: current.announcement.postedAt, dateModified: current.updatedAt,
      temporalCoverage: current.resetAt ?? undefined, citation: current.announcement.url,
    };
  }
  if (route.kind === 'history') {
    const dataset = {
      '@type': 'Dataset', '@id': `${ORIGIN}/data/history.json#dataset`,
      name: 'Codex Reset Watch public reset archive', description: 'Public source posts and converted target times used by the Codex Reset Watch history page.',
      url: `${ORIGIN}/data/history.json`, isAccessibleForFree: true,
      creator: { '@type': 'Organization', name: 'WarpNav', url: 'https://warpnav.com/' },
      dateModified: webpage.dateModified,
      distribution: [{ '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${ORIGIN}/data/history.json` }],
    };
    webpage.mainEntity = { '@id': dataset['@id'] };
    webpage.hasPart = history.map((record) => ({
      '@type': 'CreativeWork', '@id': `${url}#${record.id}`, name: `Codex reset record ${record.targetAt}`,
      datePublished: record.announcement.postedAt, temporalCoverage: record.targetAt, sameAs: record.announcement.url,
    }));
    return { '@context': 'https://schema.org', '@graph': [website, webpage, dataset] };
  }
  return { '@context': 'https://schema.org', '@graph': [website, webpage] };
}

for (const route of routes) {
  let html = readFileSync(route.file, 'utf8');
  const jsonLd = JSON.stringify(structuredData(route)).replace(/</g, '\\u003c');
  const bootstrap = JSON.stringify({ current, history }).replace(/</g, '\\u003c');
  html = html.replace('</head>', `    <script>window.__CRW_BOOTSTRAP__=${bootstrap};</script>\n    <script type="application/ld+json">${jsonLd}</script>\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${snapshot(route)}${footerSnapshot(route.locale, route.kind === 'home')}</div>`);
  writeFileSync(route.file, html);
}

const latestHistoryUpdate = history.reduce((latest, item) => item.recordedAt > latest ? item.recordedAt : latest, current.updatedAt).slice(0, 10);
const currentUpdate = current.updatedAt.slice(0, 10);
const sitemapEntries = routes.map((route) => {
  const alternates = Object.keys(locales).map((locale) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${ORIGIN}${routePath(locale, route.kind)}" />`).join('\n');
  const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${routePath('en', route.kind)}" />`;
  return `  <url>\n    <loc>${ORIGIN}${route.path}</loc>\n    <lastmod>${route.kind === 'history' ? latestHistoryUpdate : currentUpdate}</lastmod>\n${alternates}\n${xDefault}\n  </url>`;
}).join('\n');
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapEntries}\n</urlset>\n`);
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
writeFileSync(join(DIST, 'llms.txt'), `# Codex Reset Watch\n\n> A multilingual, human-curated tracker for confirmed and upcoming Codex usage resets, with countdowns, source posts, verified history, and optional browser alerts. It is not affiliated with OpenAI.\n\n## Canonical pages\n- [English current reset](${ORIGIN}/)\n- [English reset history](${ORIGIN}/history/)\n- [简体中文当前重置](${ORIGIN}/zh-CN/)\n- [简体中文历史记录](${ORIGIN}/zh-CN/history/)\n- [繁體中文目前重置](${ORIGIN}/zh-TW/)\n- [繁體中文歷史記錄](${ORIGIN}/zh-TW/history/)\n\n## Machine-readable data\n- [Current status JSON](${ORIGIN}/data/current.json)\n- [History JSON](${ORIGIN}/data/history.json)\n\n## Editorial method\n- Every event links to the public post it was derived from.\n- Original quotations are preserved in English.\n- Times are stored as ISO 8601 UTC; localized pages format them for their stated time zone.\n- A countdown reaching zero does not prove that a reset occurred. Confirmed outcomes are recorded separately.\n\n## Source and ownership\n- Primary public source monitored manually: Tibo (@thsottiaux) on X.\n- Project owner: [WarpNav](https://warpnav.com/)\n- Source code: [GitHub](https://github.com/Sunzenki/codex-reset-watch)\n`);
copyFileSync(join(ROOT, 'ads.txt'), join(DIST, 'ads.txt'));

console.log('SEO postbuild complete: static snapshots, JSON-LD, sitemap, robots, llms.txt, and ads.txt');

/**
 * Free website health checker — Google PageSpeed Insights v5 (client-side).
 * Loaded lazily by HealthCheck.astro (when the section nears the viewport or
 * on first interaction). No storage: the last result lives in memory only.
 */
import { healthCheckCopy as copy } from '../data/healthcheck';

type Strategy = 'mobile' | 'desktop';
type ScoreKey = 'performance' | 'seo' | 'accessibility' | 'best-practices';

interface HealthScores {
  performance: number | null;
  seo: number | null;
  accessibility: number | null;
  'best-practices': number | null;
}

interface HealthResult {
  url: string;
  strategy: Strategy;
  scores: HealthScores;
  metrics: Record<string, string>;
  audits: string[];
}

interface PsiAudit {
  title?: string;
  score?: number | null;
  scoreDisplayMode?: string;
  displayValue?: string;
  details?: {
    type?: string;
    overallSavingsMs?: number;
    overallSavingsBytes?: number;
  };
  metricSavings?: Record<string, number>;
}

interface PsiResponse {
  lighthouseResult?: {
    categories?: Partial<Record<ScoreKey, { score?: number | null }>>;
    audits?: Record<string, PsiAudit | undefined>;
  };
}

const METRIC_IDS = [
  'first-contentful-paint',
  'largest-contentful-paint',
  'total-blocking-time',
  'cumulative-layout-shift',
  'speed-index',
] as const;

const SCORE_KEYS: ScoreKey[] = ['performance', 'seo', 'accessibility', 'best-practices'];
const TIMEOUT_MS = 90_000;
const STATUS_INTERVAL_MS = 3500;

const root = document.querySelector<HTMLElement>('[data-healthcheck]');

if (root) {
  init(root);
}

function init(widget: HTMLElement) {
  const form = widget.querySelector<HTMLFormElement>('#hc-form');
  if (!form) return;

  const urlInput = widget.querySelector<HTMLInputElement>('#hc-url');
  const urlError = widget.querySelector<HTMLElement>('#hc-url-error');
  const submit = widget.querySelector<HTMLButtonElement>('#hc-submit');
  const submitLabel = widget.querySelector<HTMLElement>('#hc-submit-label');
  const errorBox = widget.querySelector<HTMLElement>('#hc-error');
  const errorText = widget.querySelector<HTMLElement>('#hc-error-text');
  const errorFallback = widget.querySelector<HTMLAnchorElement>('#hc-error-fallback');
  const errorWa = widget.querySelector<HTMLAnchorElement>('#hc-error-wa');
  const loading = widget.querySelector<HTMLElement>('#hc-loading');
  const statusText = widget.querySelector<HTMLElement>('#hc-status');
  const results = widget.querySelector<HTMLElement>('#hc-results');
  const testedUrl = widget.querySelector<HTMLElement>('[data-hc-tested-url]');
  const testedStrategy = widget.querySelector<HTMLElement>('[data-hc-tested-strategy]');
  const auditsList = widget.querySelector<HTMLElement>('#hc-audits');
  const noAudits = widget.querySelector<HTMLElement>('#hc-no-audits');
  const ctaHeading = widget.querySelector<HTMLElement>('#hc-cta-heading');
  const ctaWa = widget.querySelector<HTMLAnchorElement>('#hc-cta-wa');
  const ctaMail = widget.querySelector<HTMLAnchorElement>('#hc-cta-mail');
  const announceEl = widget.querySelector<HTMLElement>('#hc-announce');

  if (!urlInput || !submit) return;

  const waNumber = (widget.dataset.waNumber || '').replace(/[^0-9]/g, '');
  const emailAddress = widget.dataset.email || '';
  const apiKey = (widget.dataset.apiKey || '').trim();
  const gauges = Array.from(widget.querySelectorAll<HTMLElement>('[data-hc-gauge]'));
  const metrics = Array.from(widget.querySelectorAll<HTMLElement>('[data-hc-metric]'));

  let running = false;
  // Memory only — deliberately never written to localStorage or cookies.
  let lastResult: HealthResult | null = null;

  function setHidden(el: Element | null, hidden: boolean) {
    if (el) el.toggleAttribute('hidden', hidden);
  }

  function announce(message: string) {
    if (announceEl) announceEl.textContent = message;
  }

  function showUrlError(message: string) {
    if (urlError) {
      urlError.textContent = message;
      urlError.hidden = false;
    }
    urlInput?.setAttribute('aria-invalid', 'true');
    urlInput?.focus();
  }

  function clearUrlError() {
    if (urlError) {
      urlError.textContent = '';
      urlError.hidden = true;
    }
    urlInput?.removeAttribute('aria-invalid');
  }

  function strategy(): Strategy {
    const checked = form?.querySelector<HTMLInputElement>('input[name="hc-device"]:checked');
    return checked?.value === 'desktop' ? 'desktop' : 'mobile';
  }

  function normalizeUrl(raw: string): { url: string } | { error: string } {
    let value = raw.trim();
    if (!value) return { error: copy.errors.invalidUrl };
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) value = `https://${value}`;

    let parsed: URL;
    try {
      parsed = new URL(value);
    } catch {
      return { error: copy.errors.invalidUrl };
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { error: copy.errors.protocol };
    }
    if (!parsed.hostname) return { error: copy.errors.invalidUrl };

    const host = parsed.hostname.toLowerCase().replace(/\.$/, '');
    const isIpv4 = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
    const isIpv6 = host.includes(':') || host.startsWith('[');
    const isLocal =
      host === 'localhost' ||
      host.endsWith('.localhost') ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host.endsWith('.home.arpa') ||
      !host.includes('.');

    if (isIpv4 || isIpv6 || isLocal) {
      return { error: copy.errors.privateHost };
    }

    parsed.hash = '';
    return { url: parsed.href };
  }

  function ratingFor(score: number | null): 'good' | 'average' | 'poor' | 'none' {
    if (score === null) return 'none';
    if (score < 50) return 'poor';
    if (score < 90) return 'average';
    return 'good';
  }

  function gaugeLabel(id: string): string {
    return copy.gauges.find((gauge) => gauge.id === id)?.label || id;
  }

  function scoreText(value: number | null): string {
    return value === null ? 'not reported' : String(value);
  }

  function waLink(message: string): string {
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  }

  function mailLink(subject: string, body: string): string {
    return `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function buildApiUrl(url: string, device: Strategy): string {
    const params = new URLSearchParams();
    params.set('url', url);
    params.set('strategy', device);
    for (const key of SCORE_KEYS) params.append('category', key);
    if (apiKey) params.set('key', apiKey);
    return `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${params.toString()}`;
  }

  function parseResult(data: unknown, url: string, device: Strategy): HealthResult | null {
    if (!data || typeof data !== 'object') return null;
    const lh = (data as PsiResponse).lighthouseResult;
    if (!lh || typeof lh !== 'object' || !lh.categories || typeof lh.categories !== 'object') {
      return null;
    }

    const scoreFor = (key: ScoreKey): number | null => {
      const raw = lh.categories?.[key]?.score;
      return typeof raw === 'number' && Number.isFinite(raw) ? Math.round(raw * 100) : null;
    };

    const scores: HealthScores = {
      performance: scoreFor('performance'),
      seo: scoreFor('seo'),
      accessibility: scoreFor('accessibility'),
      'best-practices': scoreFor('best-practices'),
    };

    const audits = lh.audits && typeof lh.audits === 'object' ? lh.audits : {};
    const metricIds = new Set<string>(METRIC_IDS);
    const metricValues: Record<string, string> = {};
    for (const id of METRIC_IDS) {
      const audit = audits[id];
      metricValues[id] =
        audit && typeof audit.displayValue === 'string' && audit.displayValue.trim()
          ? audit.displayValue.trim()
          : '';
    }

    const ignoredModes = new Set(['notApplicable', 'manual', 'informative', 'error']);
    const failedByTitle = new Map<string, number>();

    for (const [id, audit] of Object.entries(audits)) {
      if (!audit || typeof audit !== 'object') continue;
      if (metricIds.has(id)) continue;
      if (audit.scoreDisplayMode && ignoredModes.has(audit.scoreDisplayMode)) continue;

      const savingsMs = Number(audit.details?.overallSavingsMs) || 0;
      const savingsBytes = Number(audit.details?.overallSavingsBytes) || 0;
      const scoreFailed = typeof audit.score === 'number' && audit.score < 0.9;
      const isOpportunity =
        audit.details?.type === 'opportunity' && (savingsMs > 0 || savingsBytes > 0);
      if (!scoreFailed && !isOpportunity) continue;

      const title = typeof audit.title === 'string' ? audit.title.trim() : '';
      if (!title) continue;

      let metricSavings = 0;
      if (audit.metricSavings && typeof audit.metricSavings === 'object') {
        metricSavings = Object.values(audit.metricSavings).reduce<number>(
          (sum, value) => sum + (Number(value) || 0),
          0
        );
      }
      const scoreImpact =
        typeof audit.score === 'number' ? (1 - audit.score) * 1000 : 0;
      const impact = savingsMs + savingsBytes / 1000 + metricSavings + scoreImpact;
      const previous = failedByTitle.get(title) ?? -Infinity;
      if (impact > previous) failedByTitle.set(title, impact);
    }

    const auditTitles = [...failedByTitle.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([title]) => title);

    return { url, strategy: device, scores, metrics: metricValues, audits: auditTitles };
  }

  function resolveErrorMessage(error: unknown, timedOut: boolean): string {
    if (timedOut) return copy.errors.timeout;
    if (error instanceof Error) {
      if (error.message === 'quota') return copy.errors.quota;
      if (error.message === 'invalidResponse') return copy.errors.invalidResponse;
      if (error.message === 'http') return copy.errors.http;
      if (error.name === 'AbortError') return copy.errors.timeout;
    }
    return copy.errors.network;
  }

  function renderResult(result: HealthResult) {
    const deviceLabel = result.strategy === 'desktop' ? copy.desktop : copy.mobile;

    if (testedUrl) testedUrl.textContent = result.url;
    if (testedStrategy) testedStrategy.textContent = deviceLabel;

    for (const gauge of gauges) {
      const id = (gauge.dataset.hcGauge || '') as ScoreKey;
      const score = result.scores[id] ?? null;
      const scoreEl = gauge.querySelector<HTMLElement>('[data-hc-score]');
      if (scoreEl) scoreEl.textContent = score === null ? copy.emptyValue : String(score);
      gauge.dataset.rating = ratingFor(score);
      gauge.style.setProperty('--pct', score === null ? '0%' : `${score}%`);
      gauge.setAttribute(
        'aria-label',
        score === null
          ? `${gaugeLabel(id)}: not reported`
          : `${gaugeLabel(id)}: ${score} out of 100`
      );
    }

    for (const metricEl of metrics) {
      const id = metricEl.dataset.hcMetric || '';
      metricEl.textContent = result.metrics[id] || copy.emptyValue;
    }

    const list = auditsList;
    if (list) {
      list.replaceChildren();
      for (const title of result.audits) {
        const li = document.createElement('li');
        li.className =
          'flex items-start gap-2.5 rounded-xl border border-line bg-surface-2/40 px-3.5 py-2.5 text-sm text-ink';
        const bullet = document.createElement('span');
        bullet.className = 'mt-1.5 size-1.5 shrink-0 rounded-full bg-accent';
        bullet.setAttribute('aria-hidden', 'true');
        const text = document.createElement('span');
        text.className = 'min-w-0 break-words';
        text.textContent = title;
        li.append(bullet, text);
        list.append(li);
      }
      setHidden(noAudits, result.audits.length > 0);
      setHidden(list, result.audits.length === 0);
    }

    const known = SCORE_KEYS.map((key) => result.scores[key]).filter(
      (value): value is number => typeof value === 'number'
    );
    const allHigh = known.length === SCORE_KEYS.length && known.every((value) => value >= 90);
    const headline = allHigh ? copy.ctaGreat : copy.ctaImprove;
    if (ctaHeading) ctaHeading.textContent = headline;

    const lines = [
      `Hi Joy, I ran the free website health check on ${result.url} (${deviceLabel.toLowerCase()}).`,
      `Performance: ${scoreText(result.scores.performance)}`,
      `SEO: ${scoreText(result.scores.seo)}`,
      `Accessibility: ${scoreText(result.scores.accessibility)}`,
      `Best Practices: ${scoreText(result.scores['best-practices'])}`,
      '',
      allHigh
        ? "I'd like to talk about new features, SEO or automation."
        : 'Can you help me improve it?',
    ];
    const message = lines.join('\n');
    if (ctaWa) ctaWa.href = waLink(message);
    if (ctaMail) ctaMail.href = mailLink('Website health check follow-up', message);

    announce(
      `Results for ${result.url} on ${deviceLabel}: ` +
        `Performance ${scoreText(result.scores.performance)}, ` +
        `SEO ${scoreText(result.scores.seo)}, ` +
        `Accessibility ${scoreText(result.scores.accessibility)}, ` +
        `Best Practices ${scoreText(result.scores['best-practices'])}.`
    );
  }

  function showError(message: string, url: string) {
    if (errorText) errorText.textContent = message;
    if (errorFallback) {
      errorFallback.href = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url)}`;
    }
    if (errorWa) {
      errorWa.href = waLink(
        `Hi Joy, I tried the free website health check for ${url}, but the test did not finish.`
      );
    }
    setHidden(errorBox, false);
    setHidden(results, true);
  }

  urlInput.addEventListener('input', () => {
    if (urlInput.getAttribute('aria-invalid') === 'true') clearUrlError();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (running) return;

    const normalized = normalizeUrl(urlInput.value);
    if ('error' in normalized) {
      showUrlError(normalized.error);
      return;
    }
    clearUrlError();

    const url = normalized.url;
    urlInput.value = url;
    const device = strategy();

    running = true;
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    if (submitLabel) submitLabel.textContent = copy.submitting;

    setHidden(errorBox, true);
    setHidden(results, true);
    setHidden(loading, false);

    let statusIndex = 0;
    if (statusText) statusText.textContent = copy.loadingStatus[0];
    const statusTimer = window.setInterval(() => {
      statusIndex = (statusIndex + 1) % copy.loadingStatus.length;
      if (statusText) statusText.textContent = copy.loadingStatus[statusIndex];
    }, STATUS_INTERVAL_MS);

    const controller = new AbortController();
    let timedOut = false;
    const timeoutTimer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, TIMEOUT_MS);

    try {
      const response = await fetch(buildApiUrl(url, device), {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });

      if (response.status === 429) throw new Error('quota');
      if (!response.ok) throw new Error('http');

      let data: unknown;
      try {
        data = await response.json();
      } catch {
        throw new Error('invalidResponse');
      }

      const result = parseResult(data, url, device);
      if (!result) throw new Error('invalidResponse');

      lastResult = result;
      renderResult(result);
      setHidden(results, false);
    } catch (error) {
      showError(resolveErrorMessage(error, timedOut), url);
    } finally {
      window.clearTimeout(timeoutTimer);
      window.clearInterval(statusTimer);
      setHidden(loading, true);
      running = false;
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
      if (submitLabel) submitLabel.textContent = copy.submit;
      void lastResult;
    }
  });
}

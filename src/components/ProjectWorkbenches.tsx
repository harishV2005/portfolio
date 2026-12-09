import { useCallback, useEffect, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { motion } from 'motion/react';
import { ChevronUp, CloudSun, Pause, Play } from 'lucide-react';

type AgriLang = 'EN' | 'HI' | 'TA';
type AgriAgent = 'crop' | 'weather' | 'market' | 'schemes' | 'finance';

const AGRI_CONTENT: Record<
  AgriLang,
  {
    weatherDistrict: string;
    agents: Record<AgriAgent, { label: string; headline: string; detail: string }>;
  }
> = {
  EN: {
    weatherDistrict: 'Tamil Nadu · Humidity 64%',
    agents: {
      crop: {
        label: 'Crop Health',
        headline: 'Leaf Blight Diagnosis & NPK Plan',
        detail: 'Recommended foliar spray at dawn & balanced 82-44-38 NPK split.',
      },
      weather: {
        label: 'Weather',
        headline: '7-Day Microclimate Advisory',
        detail: 'Low rainfall window next 48h — ideal for irrigation & top dressing.',
      },
      market: {
        label: 'Market Price',
        headline: 'Regional Mandi Price Index',
        detail: 'Turmeric ₹14,200/qtl (+4.2% wk) · Paddy ₹2,340/qtl.',
      },
      schemes: {
        label: 'Gov Schemes',
        headline: 'PM-KISAN & Crop Insurance Match',
        detail: '3 eligible state & central subsidies matched for 2.4 ha holding.',
      },
      finance: {
        label: 'Finance',
        headline: 'Seasonal Input & Yield Ledger',
        detail: 'Projected net margin ₹64,500/acre with KCC 4% interest credit.',
      },
    },
  },
  HI: {
    weatherDistrict: 'तमिलनाडु · आर्द्रता 64%',
    agents: {
      crop: {
        label: 'फसल स्वास्थ्य',
        headline: 'पत्ती झुलसा निदान और NPK योजना',
        detail: 'भोर में फोलियर स्प्रे और संतुलित 82-44-38 NPK खुराक की सलाह।',
      },
      weather: {
        label: 'मौसम',
        headline: '7-दिवसीय सूक्ष्म जलवायु सलाह',
        detail: 'अगले 48 घंटों में कम वर्षा — सिंचाई और खाद के लिए उपयुक्त।',
      },
      market: {
        label: 'मंडी भाव',
        headline: 'क्षेत्रीय मंडी मूल्य सूचकांक',
        detail: 'हल्दी ₹14,200/क्विंटल (+4.2%) · धान ₹2,340/क्विंटल।',
      },
      schemes: {
        label: 'सरकारी योजनाएं',
        headline: 'पीएम-किसान और फसल बीमा मिलान',
        detail: '2.4 हेक्टेयर जोत के लिए 3 पात्र राज्य और केंद्रीय सब्सिडी।',
      },
      finance: {
        label: 'वित्त',
        headline: 'मौसमी लागत और उपज बही',
        detail: 'केसीसी 4% ब्याज ऋण के साथ अनुमानित शुद्ध लाभ ₹64,500/एकड़।',
      },
    },
  },
  TA: {
    weatherDistrict: 'தமிழ்நாடு · ஈரப்பதம் 64%',
    agents: {
      crop: {
        label: 'பயிர் நலம்',
        headline: 'இலை கருகல் நோய் மற்றும் NPK திட்டம்',
        detail: 'அதிகாலை தெளிப்பு மற்றும் சமநிலை 82-44-38 NPK அளவு பரிந்துரை.',
      },
      weather: {
        label: 'வானிலை',
        headline: '7-நாள் வானிலை ஆலோசனை',
        detail: 'அடுத்த 48 மணி நேரம் மழை குறைவு — நீர்ப்பாசனத்திற்கு உகந்தது.',
      },
      market: {
        label: 'சந்தை விலை',
        headline: 'மண்டல சந்தை விலை நிலவரம்',
        detail: 'மஞ்சள் ₹14,200/குவிண்டால் (+4.2%) · நெல் ₹2,340/குவிண்டால்.',
      },
      schemes: {
        label: 'அரசு திட்டங்கள்',
        headline: 'PM-KISAN & பயிர் காப்பீட்டு பொருத்தம்',
        detail: '2.4 ஹெக்டேர் நிலத்திற்கு 3 தகுதியான மானியத் திட்டங்கள்.',
      },
      finance: {
        label: 'நிதி',
        headline: 'பருவகால செலவு & மகசூல் கணக்கு',
        detail: 'KCC 4% வட்டி கடனுடன் ஏக்கருக்கு ₹64,500 நிகர லாப கணிப்பு.',
      },
    },
  },
};

export function AgriSevaWorkbench() {
  const [lang, setLang] = useState<AgriLang>('EN');
  const [activeAgent, setActiveAgent] = useState<AgriAgent>('crop');

  const currentLangData = AGRI_CONTENT[lang];
  const agentKeys: AgriAgent[] = ['crop', 'weather', 'market', 'schemes', 'finance'];

  return (
    <div className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-5 sm:p-6 text-light-on-surface dark:text-dark-on-surface flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline dark:border-dark-outline pb-3">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="font-mono text-mono-sm font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
            AgriSeva AI — Multi-Agent Workbench
          </span>
          <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            · Sample data — demo preview
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-mono-sm shrink-0">
          {(
            [
              { code: 'EN', label: 'EN' },
              { code: 'HI', label: 'हिं' },
              { code: 'TA', label: 'தமிழ்' },
            ] as const
          ).map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setLang(item.code)}
              aria-pressed={lang === item.code}
              className={`px-2 py-0.5 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                lang === item.code
                  ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-semibold'
                  : 'border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        {/* Primary Active Agent Card */}
        <div className="sm:col-span-7 p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-mono-sm text-accent-strong dark:text-accent font-semibold uppercase">
              {currentLangData.agents[activeAgent].label} AGENT
            </span>
            <span className="px-2 py-0.5 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-mono text-mono-sm font-semibold shrink-0">
              Gemini-powered
            </span>
          </div>
          <div>
            <p className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {currentLangData.agents[activeAgent].headline}
            </p>
            {activeAgent !== 'crop' && (
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                {currentLangData.agents[activeAgent].detail}
              </p>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-light-outline dark:border-dark-outline font-mono text-mono-sm tabular-nums">
            <div>
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                N
              </span>
              <strong>82 kg/ha</strong>
            </div>
            <div>
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                P
              </span>
              <strong>44 kg/ha</strong>
            </div>
            <div>
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                K
              </span>
              <strong>38 kg/ha</strong>
            </div>
          </div>
        </div>

        {/* Weather Agent Card */}
        <div className="sm:col-span-5 p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-3">
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            WEATHER AGENT
          </span>
          <div className="flex items-baseline justify-between">
            <span className="font-display text-headline-lg text-accent-strong dark:text-accent tabular-nums">
              29°C
            </span>
            <CloudSun
              className="w-7 h-7 text-accent-strong dark:text-accent"
              aria-hidden="true"
            />
          </div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {currentLangData.weatherDistrict}
          </span>
        </div>
      </div>

      {/* 5-Agent Workflow Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
        {agentKeys.map((key) => {
          const isActive = activeAgent === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveAgent(key)}
              aria-pressed={isActive}
              className={`p-2.5 rounded-sm font-mono text-mono-sm text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                isActive
                  ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-semibold'
                  : 'bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface'
              }`}
            >
              {currentLangData.agents[key].label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const MATH_SYMBOLS = [
  { symbol: '∫', latex: String.raw`\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}` },
  { symbol: '∑', latex: String.raw`\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}` },
  { symbol: '∂', latex: String.raw`\frac{\partial u}{\partial t} = \alpha \nabla^2 u` },
  { symbol: '√', latex: String.raw`\sqrt{r^2 \cos^2\theta + r^2 \sin^2\theta} = r` },
  { symbol: '∞', latex: String.raw`\lim_{x\to\infty}\left(1 + \frac{1}{x}\right)^x = e` },
  { symbol: 'lim', latex: String.raw`\lim_{\theta\to 0}\frac{\sin(\theta)}{\theta} = 1` },
];

export function CalculusHubPreview() {
  const [voted, setVoted] = useState(false);
  const [selectedSymbol, setSelectedSymbol] = useState('∫');
  const [previewLang, setPreviewLang] = useState<'EN' | 'HI' | 'TA'>('EN');

  const questionTitles: Record<'EN' | 'HI' | 'TA', string> = {
    EN: 'Evaluating the Gaussian Integral using polar coordinates',
    HI: 'ध्रुवीय निर्देशांक का उपयोग करके गॉसियन समाकलन का मूल्यांकन',
    TA: 'துருவ ஆயங்களைப் பயன்படுத்தி காஸியன் தொகையீட்டை மதிப்பிடுதல்',
  };

  const activeLatex =
    MATH_SYMBOLS.find((item) => item.symbol === selectedSymbol)?.latex ??
    MATH_SYMBOLS[0].latex;

  const renderedKatexHtml = katex.renderToString(activeLatex, {
    throwOnError: false,
    displayMode: true,
  });

  return (
    <div className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-5 sm:p-6 text-light-on-surface dark:text-dark-on-surface flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2 border-b border-light-outline dark:border-dark-outline pb-3">
        <span className="font-mono text-mono-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
          Calculus Hub — Q&amp;A Thread
        </span>
        <span className="px-2.5 py-1 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-mono text-mono-sm font-semibold">
          KaTeX Rendered
        </span>
      </div>

      {/* Math Symbol Picker Strip */}
      <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-mono text-body-md">
        <span className="text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mr-2">
          SYMBOLS:
        </span>
        {MATH_SYMBOLS.map((item) => {
          const active = selectedSymbol === item.symbol;
          return (
            <button
              key={item.symbol}
              type="button"
              onClick={() => setSelectedSymbol(item.symbol)}
              aria-pressed={active}
              className={`px-2.5 py-1 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                active
                  ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-semibold'
                  : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface'
              }`}
            >
              {item.symbol}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      <div className="p-5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex gap-5">
        <button
          type="button"
          onClick={() => setVoted((prev) => !prev)}
          aria-pressed={voted}
          aria-label="Upvote question"
          className={`flex flex-col items-center justify-center gap-1 font-mono text-mono-sm tabular-nums px-2 py-1 rounded-sm transition-colors cursor-pointer self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
            voted
              ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent'
              : 'hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
          }`}
        >
          <ChevronUp className="w-[18px] h-[18px]" aria-hidden="true" />
          <span className="font-bold text-title-lg">{voted ? 43 : 42}</span>
          <span
            className={
              voted
                ? 'text-on-accent-strong dark:text-on-accent'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }
          >
            votes
          </span>
        </button>

        <div className="flex-1 flex flex-col gap-3 min-w-0">
          <h4 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
            {questionTitles[previewLang]}
          </h4>
          <div
            className="p-4 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-center overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: renderedKatexHtml }}
          />
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>#integration #multivariable</span>
            <div className="flex items-center gap-1.5">
              <span>Translated:</span>
              {(['EN', 'HI', 'TA'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setPreviewLang(code)}
                  className={`px-1.5 py-0.5 rounded-sm cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                    previewLang === code
                      ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-semibold'
                      : 'hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type CodeLang = 'Java' | 'C++' | 'Python';

const BUBBLE_SNIPPETS: Record<CodeLang, string> = {
  Java: `if (arr[j] > arr[j + 1]) {\n  swap(arr, j, j + 1);\n}`,
  'C++': `if (arr[j] > arr[j + 1]) {\n  std::swap(arr[j], arr[j + 1]);\n}`,
  Python: `if arr[j] > arr[j + 1]:\n  arr[j], arr[j + 1] = arr[j + 1], arr[j]`,
};

interface SortBar {
  id: number;
  value: number;
}

const INITIAL_BARS: SortBar[] = [68, 42, 88, 30, 55, 76].map((value, idx) => ({
  id: idx + 1,
  value,
}));

export function TraceLabWorkbench() {
  const [bars, setBars] = useState<SortBar[]>(INITIAL_BARS);
  const [passI, setPassI] = useState(0);
  const [indexJ, setIndexJ] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [codeLang, setCodeLang] = useState<CodeLang>('Java');

  const isDone = passI >= bars.length - 1;

  const stepSort = useCallback(() => {
    if (passI >= bars.length - 1) {
      setIsPlaying(false);
      return;
    }

    const nextBars = [...bars];
    let nextSwaps = swaps;
    if (nextBars[indexJ].value > nextBars[indexJ + 1].value) {
      const tmp = nextBars[indexJ];
      nextBars[indexJ] = nextBars[indexJ + 1];
      nextBars[indexJ + 1] = tmp;
      nextSwaps += 1;
    }

    let nextJ = indexJ + 1;
    let nextI = passI;
    if (nextJ >= nextBars.length - 1 - passI) {
      nextJ = 0;
      nextI += 1;
    }

    setBars(nextBars);
    setSwaps(nextSwaps);
    setIndexJ(nextJ);
    setPassI(nextI);
    if (nextI >= nextBars.length - 1) {
      setIsPlaying(false);
    }
  }, [bars, indexJ, passI, swaps]);

  const resetSort = () => {
    setIsPlaying(false);
    setBars(INITIAL_BARS);
    setPassI(0);
    setIndexJ(0);
    setSwaps(0);
  };

  useEffect(() => {
    if (!isPlaying || isDone) return;
    const timer = window.setTimeout(() => {
      stepSort();
    }, 520);
    return () => window.clearTimeout(timer);
  }, [isPlaying, isDone, stepSort]);

  return (
    <div className="rounded-md bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline dark:border-dark-outline pb-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface font-semibold">
            TraceLab — Execution Workbench
          </span>
          <span className="px-2 py-0.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Bubble Sort
          </span>
          {isDone && (
            <span className="px-2 py-0.5 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-mono text-mono-sm font-semibold">
              Sorted!
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            disabled={isDone}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm hover:border-light-on-surface dark:hover:border-dark-on-surface disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={stepSort}
            disabled={isDone}
            className="px-3 py-1 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-mono text-mono-sm font-semibold hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            Step
          </button>
          <button
            type="button"
            onClick={resetSort}
            className="px-3 py-1 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm hover:border-light-on-surface dark:hover:border-dark-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Algorithm Bars with stable IDs for smooth swap animations */}
      <div className="h-44 p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-end justify-center gap-2 sm:gap-3">
        {bars.map((bar, idx) => {
          const isSortedTail = isDone || idx >= bars.length - passI;
          const isActiveCompare = !isDone && (idx === indexJ || idx === indexJ + 1);
          const barClass = isSortedTail
            ? 'bg-accent-terracotta text-on-accent-terracotta font-bold'
            : isActiveCompare
              ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-bold'
              : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline';
          return (
            <motion.div
              key={bar.id}
              layout
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className={`w-8 sm:w-10 rounded-t-sm flex items-end justify-center pb-2 font-mono text-mono-sm transition-colors duration-150 tabular-nums ${barClass}`}
              style={{ height: `${bar.value}%` }}
            >
              {bar.value}
            </motion.div>
          );
        })}
      </div>

      {/* Live Variable Tracking + Code View */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 font-mono text-mono-sm">
        <div className="sm:col-span-5 p-3 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-2 tabular-nums">
          <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
            VARIABLE TRACKER
          </span>
          <div className="flex justify-between">
            <span>pass (i):</span>
            <span className="text-accent-strong dark:text-accent font-semibold">{passI}</span>
          </div>
          <div className="flex justify-between">
            <span>index (j):</span>
            <span className="text-accent-strong dark:text-accent font-semibold">{indexJ}</span>
          </div>
          <div className="flex justify-between">
            <span>swaps:</span>
            <span className="text-light-on-surface dark:text-dark-on-surface font-semibold">
              {swaps}
            </span>
          </div>
        </div>
        <div className="sm:col-span-7 p-3 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline">
          <div className="flex items-center justify-between text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1.5 gap-2">
            <span>LIVE CODE</span>
            <div className="flex items-center gap-1.5">
              {(['Java', 'C++', 'Python'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setCodeLang(lang)}
                  className={`px-1.5 py-0.5 rounded-sm cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                    codeLang === lang
                      ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-semibold'
                      : 'hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
          <pre className="text-light-on-surface dark:text-dark-on-surface overflow-x-auto">
            <code>{BUBBLE_SNIPPETS[codeLang]}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

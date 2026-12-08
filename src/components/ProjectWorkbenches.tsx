import { useCallback, useEffect, useState } from 'react';

type AgriLang = 'EN' | 'HI' | 'TA';
type AgriAgent = 'crop' | 'weather' | 'market' | 'schemes' | 'finance';

const AGRI_CONTENT: Record<
  AgriLang,
  {
    cropTitle: string;
    weatherDistrict: string;
    agents: Record<AgriAgent, { label: string; headline: string; detail: string }>;
  }
> = {
  EN: {
    cropTitle: 'Leaf Blight Diagnosis & NPK Plan',
    weatherDistrict: 'Karur District · Humidity 64%',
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
        headline: 'Karur & Erode Mandi Rates',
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
    cropTitle: 'पत्ती झुलसा निदान और NPK योजना',
    weatherDistrict: 'करूर जिला · आर्द्रता 64%',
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
        headline: 'करूर और इरोड मंडी दरें',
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
    cropTitle: 'இலை கருகல் நோய் மற்றும் NPK திட்டம்',
    weatherDistrict: 'கரூர் மாவட்டம் · ஈரப்பதம் 64%',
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
        headline: 'கரூர் மற்றும் ஈரோடு மண்டி நிலவரம்',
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
      <div className="flex items-center justify-between gap-2 border-b border-light-outline dark:border-dark-outline pb-3">
        <span className="font-mono text-mono-sm font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
          AgriSeva AI — Multi-Agent Workbench
        </span>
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
              className={`px-2 py-0.5 rounded-sm transition-colors cursor-pointer ${
                lang === item.code
                  ? 'bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime font-semibold'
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
            <span className="font-mono text-mono-sm text-accent-cobalt dark:text-accent-lime font-semibold uppercase">
              {currentLangData.agents[activeAgent].label} AGENT
            </span>
            <span className="px-2 py-0.5 rounded-sm bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime font-mono text-mono-sm font-semibold shrink-0">
              Gemini Vision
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
            <span className="font-display text-headline-lg text-accent-cobalt dark:text-accent-lime tabular-nums">
              29°C
            </span>
            <span
              className="material-symbols-outlined text-headline-md text-accent-cobalt dark:text-accent-lime"
              aria-hidden="true"
            >
              partly_cloudy_day
            </span>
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
              className={`p-2.5 rounded-sm font-mono text-mono-sm text-center transition-colors cursor-pointer ${
                isActive
                  ? 'bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime font-semibold'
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
  { symbol: '∫', snippet: '∫_{-∞}^{∞} e^{-x²} dx = √π' },
  { symbol: '∑', snippet: '∑_{n=1}^{∞} 1/n² = π²/6' },
  { symbol: '∂', snippet: '∂u/∂t = α ∇²u' },
  { symbol: '√', snippet: '√(r² cos²θ + r² sin²θ) = r' },
  { symbol: '∞', snippet: 'lim_{x→∞} (1 + 1/x)^x = e' },
  { symbol: 'lim', snippet: 'lim_{θ→0} sin(θ)/θ = 1' },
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

  const activeSnippet =
    MATH_SYMBOLS.find((item) => item.symbol === selectedSymbol)?.snippet ??
    MATH_SYMBOLS[0].snippet;

  return (
    <div className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-5 sm:p-6 text-light-on-surface dark:text-dark-on-surface flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2 border-b border-light-outline dark:border-dark-outline pb-3">
        <span className="font-mono text-mono-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
          Calculus Hub — Q&amp;A Thread
        </span>
        <span className="px-2.5 py-1 rounded-sm bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime font-mono text-mono-sm font-semibold">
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
              className={`px-2.5 py-1 rounded-sm transition-colors cursor-pointer ${
                active
                  ? 'bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime font-semibold'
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
          className={`flex flex-col items-center justify-center gap-1 font-mono text-mono-sm tabular-nums px-2 py-1 rounded-sm transition-colors cursor-pointer self-start ${
            voted
              ? 'bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime'
              : 'hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
          }`}
        >
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            keyboard_arrow_up
          </span>
          <span className="font-bold text-title-lg">{voted ? 43 : 42}</span>
          <span
            className={
              voted
                ? 'text-on-accent-cobalt dark:text-on-accent-lime'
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
          <div className="p-4 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline dark:border-dark-outline font-mono text-body-lg text-center tracking-wide overflow-x-auto">
            {selectedSymbol === '∫' ? (
              <span>
                ∫<sub>−∞</sub>
                <sup>∞</sup> e<sup>−x²</sup> dx = √π
              </span>
            ) : (
              <span>{activeSnippet}</span>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>#integration #multivariable</span>
            <div className="flex items-center gap-1.5">
              <span>Translated:</span>
              {(['EN', 'HI', 'TA'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setPreviewLang(code)}
                  className={`px-1.5 py-0.5 rounded-sm cursor-pointer transition-colors ${
                    previewLang === code
                      ? 'bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime font-semibold'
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

const INITIAL_ARRAY = [68, 42, 88, 30, 55, 76];

export function TraceLabWorkbench() {
  const [arr, setArr] = useState<number[]>(INITIAL_ARRAY);
  const [passI, setPassI] = useState(0);
  const [indexJ, setIndexJ] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [codeLang, setCodeLang] = useState<CodeLang>('Java');

  const isDone = passI >= arr.length - 1;

  const stepSort = useCallback(() => {
    if (passI >= arr.length - 1) {
      setIsPlaying(false);
      return;
    }

    const nextArr = [...arr];
    let nextSwaps = swaps;
    if (nextArr[indexJ] > nextArr[indexJ + 1]) {
      const tmp = nextArr[indexJ];
      nextArr[indexJ] = nextArr[indexJ + 1];
      nextArr[indexJ + 1] = tmp;
      nextSwaps += 1;
    }

    let nextJ = indexJ + 1;
    let nextI = passI;
    if (nextJ >= nextArr.length - 1 - passI) {
      nextJ = 0;
      nextI += 1;
    }

    setArr(nextArr);
    setSwaps(nextSwaps);
    setIndexJ(nextJ);
    setPassI(nextI);
    if (nextI >= nextArr.length - 1) {
      setIsPlaying(false);
    }
  }, [arr, indexJ, passI, swaps]);

  const resetSort = () => {
    setIsPlaying(false);
    setArr(INITIAL_ARRAY);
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
        <div className="flex items-center gap-3">
          <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface font-semibold">
            TraceLab — Execution Workbench
          </span>
          <span className="px-2 py-0.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Bubble Sort
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            disabled={isDone}
            className="px-3 py-1 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm hover:border-light-on-surface dark:hover:border-dark-on-surface disabled:opacity-40 cursor-pointer"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={stepSort}
            disabled={isDone}
            className="px-3 py-1 rounded-sm bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime font-mono text-mono-sm font-semibold hover:opacity-90 disabled:opacity-40 cursor-pointer"
          >
            Step
          </button>
          <button
            type="button"
            onClick={resetSort}
            className="px-3 py-1 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm hover:border-light-on-surface dark:hover:border-dark-on-surface cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Algorithm Bars */}
      <div className="h-44 p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-end justify-center gap-2 sm:gap-3">
        {arr.map((value, idx) => {
          const isSortedTail = idx >= arr.length - passI;
          const isActiveCompare = !isDone && (idx === indexJ || idx === indexJ + 1);
          const barClass = isSortedTail
            ? 'bg-accent-terracotta text-on-accent-terracotta font-bold'
            : isActiveCompare
              ? 'bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime font-bold'
              : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline';
          return (
            <div
              key={`${idx}-${value}`}
              className={`w-8 sm:w-10 rounded-t-sm flex items-end justify-center pb-2 font-mono text-mono-sm transition-all duration-150 tabular-nums ${barClass}`}
              style={{ height: `${value}%` }}
            >
              {value}
            </div>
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
            <span className="text-accent-cobalt dark:text-accent-lime font-semibold">{passI}</span>
          </div>
          <div className="flex justify-between">
            <span>index (j):</span>
            <span className="text-accent-cobalt dark:text-accent-lime font-semibold">{indexJ}</span>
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
                  className={`px-1.5 py-0.5 rounded-sm cursor-pointer transition-colors ${
                    codeLang === lang
                      ? 'bg-accent-cobalt text-on-accent-cobalt dark:bg-accent-lime dark:text-on-accent-lime font-semibold'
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

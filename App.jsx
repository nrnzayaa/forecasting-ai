import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import {
  LayoutDashboard,
  BarChart3,
  SlidersHorizontal,
  Database,
  MessageSquare,
  Upload,
  Download,
  Key,
  X,
  Send,
  Search,
  Check,
  AlertCircle,
  Command,
  Menu,
} from 'lucide-react';

// --- Built-in Sample Datasets ---
const SAMPLE_DATASETS = {
  retail: {
    id: 'retail',
    name: 'Retail Store DB',
    description: 'General brick-and-mortar retail weekly sales',
    unit: '$',
    rows: [
      { date: '2026-01-05', segment: 'Apparel', sales: 42100, forecast: 41200, holiday: 0, promo: 10, fuel: 3.15, cpi: 214.2, unemployment: 4.1, temp: 42 },
      { date: '2026-01-12', segment: 'Apparel', sales: 39800, forecast: 40500, holiday: 0, promo: 0, fuel: 3.18, cpi: 214.3, unemployment: 4.1, temp: 39 },
      { date: '2026-01-19', segment: 'Apparel', sales: 41350, forecast: 41100, holiday: 0, promo: 5, fuel: 3.20, cpi: 214.5, unemployment: 4.0, temp: 44 },
      { date: '2026-01-26', segment: 'Apparel', sales: 44900, forecast: 43800, holiday: 0, promo: 15, fuel: 3.22, cpi: 214.6, unemployment: 4.0, temp: 46 },
      { date: '2026-02-02', segment: 'Apparel', sales: 47200, forecast: 46900, holiday: 0, promo: 10, fuel: 3.25, cpi: 214.8, unemployment: 3.9, temp: 48 },
      { date: '2026-02-09', segment: 'Apparel', sales: 56400, forecast: 54800, holiday: 1, promo: 20, fuel: 3.28, cpi: 215.0, unemployment: 3.9, temp: 51 },
      { date: '2026-02-16', segment: 'Apparel', sales: 45100, forecast: 45700, holiday: 0, promo: 5, fuel: 3.30, cpi: 215.1, unemployment: 3.9, temp: 53 },
      { date: '2026-02-23', segment: 'Apparel', sales: 43900, forecast: 44200, holiday: 0, promo: 0, fuel: 3.27, cpi: 215.2, unemployment: 3.9, temp: 55 },
      { date: '2026-03-02', segment: 'Electronics', sales: 51200, forecast: 50400, holiday: 0, promo: 10, fuel: 3.24, cpi: 215.4, unemployment: 3.8, temp: 58 },
      { date: '2026-03-09', segment: 'Electronics', sales: 53600, forecast: 52900, holiday: 0, promo: 12, fuel: 3.21, cpi: 215.5, unemployment: 3.8, temp: 61 },
      { date: '2026-03-16', segment: 'Electronics', sales: 49800, forecast: 50600, holiday: 0, promo: 5, fuel: 3.19, cpi: 215.6, unemployment: 3.8, temp: 63 },
      { date: '2026-03-23', segment: 'Electronics', sales: 61500, forecast: 59900, holiday: 1, promo: 25, fuel: 3.16, cpi: 215.8, unemployment: 3.8, temp: 66 },
    ],
  },
  ecommerce: {
    id: 'ecommerce',
    name: 'E-Commerce Brand DB',
    description: 'Direct-to-consumer online storefront weekly orders',
    unit: '$',
    rows: [
      { date: '2026-01-05', segment: 'Skincare', sales: 68400, forecast: 66900, holiday: 0, promo: 15, fuel: 3.15, cpi: 214.2, unemployment: 4.1, temp: 42 },
      { date: '2026-01-12', segment: 'Skincare', sales: 62100, forecast: 63500, holiday: 0, promo: 5, fuel: 3.18, cpi: 214.3, unemployment: 4.1, temp: 39 },
      { date: '2026-01-19', segment: 'Skincare', sales: 71200, forecast: 69800, holiday: 0, promo: 20, fuel: 3.20, cpi: 214.5, unemployment: 4.0, temp: 44 },
      { date: '2026-01-26', segment: 'Skincare', sales: 65300, forecast: 65900, holiday: 0, promo: 10, fuel: 3.22, cpi: 214.6, unemployment: 4.0, temp: 46 },
      { date: '2026-02-02', segment: 'Skincare', sales: 74800, forecast: 73100, holiday: 0, promo: 15, fuel: 3.25, cpi: 214.8, unemployment: 3.9, temp: 48 },
      { date: '2026-02-09', segment: 'Skincare', sales: 92400, forecast: 89600, holiday: 1, promo: 30, fuel: 3.28, cpi: 215.0, unemployment: 3.9, temp: 51 },
      { date: '2026-02-16', segment: 'Skincare', sales: 69900, forecast: 71200, holiday: 0, promo: 10, fuel: 3.30, cpi: 215.1, unemployment: 3.9, temp: 53 },
      { date: '2026-02-23', segment: 'Accessories', sales: 54300, forecast: 53800, holiday: 0, promo: 5, fuel: 3.27, cpi: 215.2, unemployment: 3.9, temp: 55 },
      { date: '2026-03-02', segment: 'Accessories', sales: 58900, forecast: 57600, holiday: 0, promo: 15, fuel: 3.24, cpi: 215.4, unemployment: 3.8, temp: 58 },
      { date: '2026-03-09', segment: 'Accessories', sales: 61200, forecast: 60400, holiday: 0, promo: 10, fuel: 3.21, cpi: 215.5, unemployment: 3.8, temp: 61 },
      { date: '2026-03-16', segment: 'Accessories', sales: 64100, forecast: 63200, holiday: 0, promo: 15, fuel: 3.19, cpi: 215.6, unemployment: 3.8, temp: 63 },
      { date: '2026-03-23', segment: 'Accessories', sales: 83700, forecast: 80900, holiday: 1, promo: 25, fuel: 3.16, cpi: 215.8, unemployment: 3.8, temp: 66 },
    ],
  },
  walmart: {
    id: 'walmart',
    name: 'Walmart Benchmark DB',
    description: 'Historical benchmark dataset for model evaluation',
    unit: '$',
    rows: [
      { date: '2012-08-03', segment: 'Store 1 / Dept 1', sales: 1631100, forecast: 1605400, holiday: 0, promo: 8, fuel: 3.42, cpi: 221.9, unemployment: 6.9, temp: 86 },
      { date: '2012-08-10', segment: 'Store 1 / Dept 1', sales: 1592400, forecast: 1588000, holiday: 0, promo: 5, fuel: 3.49, cpi: 221.9, unemployment: 6.9, temp: 85 },
      { date: '2012-08-17', segment: 'Store 1 / Dept 1', sales: 1597800, forecast: 1612100, holiday: 0, promo: 10, fuel: 3.57, cpi: 222.0, unemployment: 6.9, temp: 84 },
      { date: '2012-08-24', segment: 'Store 1 / Dept 1', sales: 1494100, forecast: 1521000, holiday: 0, promo: 0, fuel: 3.62, cpi: 222.1, unemployment: 6.9, temp: 77 },
      { date: '2012-08-31', segment: 'Store 1 / Dept 1', sales: 1582000, forecast: 1569500, holiday: 0, promo: 12, fuel: 3.64, cpi: 222.2, unemployment: 6.9, temp: 80 },
      { date: '2012-09-07', segment: 'Store 1 / Dept 1', sales: 1661700, forecast: 1642000, holiday: 1, promo: 18, fuel: 3.73, cpi: 222.4, unemployment: 6.9, temp: 83 },
      { date: '2012-09-14', segment: 'Store 1 / Dept 1', sales: 1517400, forecast: 1538200, holiday: 0, promo: 5, fuel: 3.71, cpi: 222.5, unemployment: 6.9, temp: 74 },
      { date: '2012-09-21', segment: 'Store 1 / Dept 1', sales: 1506100, forecast: 1519000, holiday: 0, promo: 4, fuel: 3.72, cpi: 222.7, unemployment: 6.9, temp: 69 },
      { date: '2012-09-28', segment: 'Store 1 / Dept 1', sales: 1437000, forecast: 1468500, holiday: 0, promo: 0, fuel: 3.66, cpi: 222.9, unemployment: 6.9, temp: 76 },
      { date: '2012-10-05', segment: 'Store 1 / Dept 1', sales: 1670700, forecast: 1649200, holiday: 0, promo: 15, fuel: 3.61, cpi: 223.1, unemployment: 6.5, temp: 68 },
      { date: '2012-10-12', segment: 'Store 1 / Dept 1', sales: 1573000, forecast: 1581000, holiday: 0, promo: 6, fuel: 3.60, cpi: 223.2, unemployment: 6.5, temp: 62 },
      { date: '2012-10-19', segment: 'Store 1 / Dept 1', sales: 1508000, forecast: 1512400, holiday: 0, promo: 5, fuel: 3.59, cpi: 223.4, unemployment: 6.5, temp: 67 },
    ],
  },
};

const MODEL_METRICS = [
  { model: 'XGBoost', wmaeRegular: 1412, wmaePeak: 2180, rmse: 2045, mae: 1380 },
  { model: 'Random Forest', wmaeRegular: 1580, wmaePeak: 2490, rmse: 2290, mae: 1515 },
  { model: 'Decision Tree', wmaeRegular: 1940, wmaePeak: 3120, rmse: 2810, mae: 1860 },
  { model: 'Linear Reg.', wmaeRegular: 2680, wmaePeak: 4290, rmse: 3740, mae: 2510 },
  { model: 'Baseline (MA)', wmaeRegular: 3190, wmaePeak: 5110, rmse: 4410, mae: 2990 },
];

function fmtCurrency(n) {
  if (!Number.isFinite(n)) return '$0';
  return '$' + Math.round(n).toLocaleString();
}

export default function App() {
  const [activeView, setActiveView] = useState('overview');
  const [datasetId, setDatasetId] = useState('retail');
  const [customDatasets, setCustomDatasets] = useState({});
  const [dateRange, setDateRange] = useState('all');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // What-If Simulator controls
  const [simPromo, setSimPromo] = useState(10);
  const [simHoliday, setSimHoliday] = useState(false);
  const [simFuel, setSimFuel] = useState(3.25);
  const [simCpi, setSimCpi] = useState(215);
  const [simUnemployment, setSimUnemployment] = useState(4.0);
  const [simTemp, setSimTemp] = useState(55);

  // Data Explorer state
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadStatus, setUploadStatus] = useState(null);

  // Gemini API Key & Chat state
  const [apiKey, setApiKey] = useState(() => {
    try { return localStorage.getItem('forecastai_gemini_key') || ''; } catch { return ''; }
  });
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempKeyInput, setTempKeyInput] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Ready to analyze your active forecast. Ask about peak weeks, promo sensitivity, holding costs, or model error.',
    },
  ]);
  const chatEndRef = useRef(null);

  const allDatasets = useMemo(
    () => ({ ...SAMPLE_DATASETS, ...customDatasets }),
    [customDatasets]
  );
  const currentDataset = allDatasets[datasetId] || SAMPLE_DATASETS.retail;

  const filteredRows = useMemo(() => {
    const rows = currentDataset.rows || [];
    if (dateRange === 'last6') return rows.slice(-6);
    if (dateRange === 'last8') return rows.slice(-8);
    return rows;
  }, [currentDataset, dateRange]);

  const kpis = useMemo(() => {
    const totalSales = filteredRows.reduce((s, r) => s + r.sales, 0);
    const totalForecast = filteredRows.reduce((s, r) => s + r.forecast, 0);
    const absErr = filteredRows.reduce((s, r) => s + Math.abs(r.sales - r.forecast), 0);
    const mape = totalSales > 0 ? (absErr / totalSales) * 100 : 0;
    const peak = filteredRows.reduce(
      (max, r) => (r.sales > (max?.sales || 0) ? r : max),
      filteredRows[0] || { date: '-', sales: 0 }
    );
    const avgWeekly = filteredRows.length ? totalSales / filteredRows.length : 0;
    const deltaPct = totalForecast > 0 ? ((totalSales - totalForecast) / totalForecast) * 100 : 0;
    return { totalSales, totalForecast, mape, peak, avgWeekly, deltaPct };
  }, [filteredRows]);

  // What-If calculation
  const simMultiplier = useMemo(() => {
    let m = 1.0;
    m += (simPromo - 10) * 0.008;
    if (simHoliday) m += 0.14;
    m -= (simFuel - 3.25) * 0.03;
    m -= (simUnemployment - 4.0) * 0.025;
    m += (simCpi - 215) * 0.002;
    m += (simTemp - 55) * 0.0008;
    return Math.max(0.65, Math.min(1.65, m));
  }, [simPromo, simHoliday, simFuel, simCpi, simUnemployment, simTemp]);

  const simChartData = useMemo(
    () =>
      filteredRows.map((r) => ({
        date: r.date.slice(5),
        baseline: Math.round(r.forecast),
        simulated: Math.round(r.forecast * simMultiplier),
      })),
    [filteredRows, simMultiplier]
  );

  const simDeltaRevenue = kpis.totalForecast * (simMultiplier - 1);
  const simHoldingCostImpact = Math.abs(simDeltaRevenue) * 0.035;

  // Keyboard shortcut Cmd/Ctrl + K for Gemini drawer
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDrawerOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatLoading]);

  // Save Gemini key locally
  const saveApiKey = () => {
    const trimmed = tempKeyInput.trim();
    setApiKey(trimmed);
    try {
      if (trimmed) localStorage.setItem('forecastai_gemini_key', trimmed);
      else localStorage.removeItem('forecastai_gemini_key');
    } catch {}
    setShowKeyModal(false);
  };

  // Call Gemini API
  const sendToGemini = async (promptText) => {
    const text = (promptText ?? chatInput).trim();
    if (!text) return;
    setChatInput('');
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setChatLoading(true);

    const contextSummary = `Active Dataset: ${currentDataset.name} (${filteredRows.length} weeks). Total Sales: ${fmtCurrency(kpis.totalSales)}. Total Forecast: ${fmtCurrency(kpis.totalForecast)}. MAPE: ${kpis.mape.toFixed(2)}%. Peak Week: ${kpis.peak?.date} (${fmtCurrency(kpis.peak?.sales)}). What-If Settings: Promo ${simPromo}%, Holiday=${simHoliday}, Fuel=$${simFuel}, Unemployment=${simUnemployment}%, CPI=${simCpi}, Temp=${simTemp}F (Multiplier ${simMultiplier.toFixed(2)}x).`;

    if (!apiKey) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: `No Gemini API key is configured yet. Click the **API Key** button in the top bar to paste your key (stored only in your browser).\n\nLocal summary for your current view: **${currentDataset.name}** shows **${fmtCurrency(kpis.totalSales)}** total sales with a **${kpis.mape.toFixed(1)}% MAPE** and peak demand on **${kpis.peak?.date}** (${fmtCurrency(kpis.peak?.sales)}).`,
          },
        ]);
        setChatLoading(false);
      }, 350);
      return;
    }

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are a concise, practical demand forecasting analyst inside ForecastAI. Use this live dashboard context:\n${contextSummary}\n\nUser question: ${text}`,
                  },
                ],
              },
            ],
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error?.message || `API error (${res.status})`);
      }
      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        'No response text returned from Gemini.';
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: `Request failed: ${err.message}` },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  // CSV Upload handler
  const handleCsvUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = String(e.target.result || '');
        const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
        if (lines.length < 2) throw new Error('CSV needs a header row and at least one data row.');
        const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
        const dateIdx = headers.findIndex((h) => h.includes('date'));
        const salesIdx = headers.findIndex((h) => h.includes('sale') || h.includes('revenue') || h.includes('demand'));
        const segIdx = headers.findIndex((h) => h.includes('category') || h.includes('store') || h.includes('dept') || h.includes('segment'));
        const holIdx = headers.findIndex((h) => h.includes('holiday'));
        const promoIdx = headers.findIndex((h) => h.includes('promo') || h.includes('markdown') || h.includes('discount'));

        if (salesIdx === -1) throw new Error('Could not find a "sales" (or revenue/demand) column.');

        const parsed = lines.slice(1, 201).map((line, i) => {
          const cols = line.split(',').map((c) => c.trim());
          const sales = parseFloat(cols[salesIdx]) || 0;
          return {
            date: dateIdx >= 0 && cols[dateIdx] ? cols[dateIdx] : `Week ${i + 1}`,
            segment: segIdx >= 0 && cols[segIdx] ? cols[segIdx] : 'All',
            sales,
            forecast: Math.round(sales * (0.96 + (i % 5) * 0.02)),
            holiday: holIdx >= 0 ? (cols[holIdx] === '1' || cols[holIdx]?.toLowerCase() === 'true' ? 1 : 0) : 0,
            promo: promoIdx >= 0 ? parseFloat(cols[promoIdx]) || 0 : 0,
            fuel: 3.25,
            cpi: 215,
            unemployment: 4.0,
            temp: 55,
          };
        });

        const newId = `custom_${Date.now()}`;
        setCustomDatasets((prev) => ({
          ...prev,
          [newId]: {
            id: newId,
            name: file.name.replace(/\.csv$/i, ''),
            description: `Uploaded CSV (${parsed.length} rows)`,
            unit: '$',
            rows: parsed,
          },
        }));
        setDatasetId(newId);
        setUploadStatus({ type: 'ok', text: `Loaded ${parsed.length} rows from ${file.name}` });
      } catch (err) {
        setUploadStatus({ type: 'err', text: err.message });
      }
    };
    reader.readAsText(file);
  };

  // Export CSV
  const exportCsv = () => {
    const header = 'date,segment,sales,forecast,holiday,promo\n';
    const body = currentDataset.rows
      .map((r) => `${r.date},${r.segment},${r.sales},${r.forecast},${r.holiday},${r.promo}`)
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentDataset.id}-forecast.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const explorerRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return currentDataset.rows;
    return currentDataset.rows.filter(
      (r) =>
        r.date.toLowerCase().includes(q) ||
        r.segment.toLowerCase().includes(q)
    );
  }, [currentDataset, searchQuery]);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'models', label: 'Model Evaluation', icon: BarChart3 },
    { id: 'simulator', label: 'What-If Simulator', icon: SlidersHorizontal },
    { id: 'data', label: 'Data Explorer', icon: Database },
    { id: 'assistant', label: 'Gemini Assistant', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-[#0f0f10] text-[#ededec] flex font-sans">
      {/* Sidebar */}
      <aside
        className={`${
          mobileNavOpen ? 'fixed inset-y-0 left-0 z-40 flex' : 'hidden md:flex'
        } w-[224px] shrink-0 flex-col border-r border-[#242428] bg-[#111113]`}
      >
        <div className="h-14 px-4 flex items-center justify-between border-b border-[#242428]">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[#ededec] text-[#0f0f10] flex items-center justify-center text-[11px] font-semibold">
              F
            </div>
            <span className="text-sm font-medium tracking-tight">ForecastAI</span>
          </div>
          <button
            onClick={() => setMobileNavOpen(false)}
            className="md:hidden text-[#9e9ea5] hover:text-[#ededec]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 p-2 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setMobileNavOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[13px] transition-colors ${
                  active
                    ? 'bg-[#1c1c1f] text-[#ededec] font-medium'
                    : 'text-[#9e9ea5] hover:text-[#ededec] hover:bg-[#17171a]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#242428] text-[11px] text-[#7a7a82]">
          <div className="flex items-center justify-between">
            <span>Gemini API</span>
            <span className={apiKey ? 'text-emerald-400' : 'text-[#7a7a82]'}>
              {apiKey ? 'Connected' : 'Not set'}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-14 px-4 md:px-6 border-b border-[#242428] bg-[#0f0f10] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="md:hidden text-[#9e9ea5] hover:text-[#ededec]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <select
              value={datasetId}
              onChange={(e) => setDatasetId(e.target.value)}
              className="bg-[#161618] border border-[#242428] rounded-md px-2.5 py-1.5 text-[13px] text-[#ededec] focus:outline-none focus:border-[#3f3f46]"
            >
              {Object.values(allDatasets).map((ds) => (
                <option key={ds.id} value={ds.id}>
                  {ds.name}
                </option>
              ))}
            </select>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="hidden sm:block bg-[#161618] border border-[#242428] rounded-md px-2.5 py-1.5 text-[13px] text-[#9e9ea5] focus:outline-none focus:border-[#3f3f46]"
            >
              <option value="all">All weeks</option>
              <option value="last8">Last 8 weeks</option>
              <option value="last6">Last 6 weeks</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setTempKeyInput(apiKey);
                setShowKeyModal(true);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#242428] bg-[#161618] hover:bg-[#1c1c1f] text-[12px] text-[#ededec] transition-colors"
            >
              <Key className="w-3.5 h-3.5 text-[#9e9ea5]" />
              <span className="hidden sm:inline">{apiKey ? 'API Key set' : 'API Key'}</span>
            </button>
            <button
              onClick={() => setDrawerOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#e5e7eb] hover:bg-white text-[#0f0f10] text-[12px] font-medium transition-colors"
            >
              <Command className="w-3.5 h-3.5" />
              <span>Ask Gemini</span>
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 md:p-6 max-w-6xl w-full mx-auto space-y-6">
          {/* OVERVIEW */}
          {activeView === 'overview' && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h1 className="text-lg font-medium tracking-tight">{currentDataset.name}</h1>
                  <p className="text-[13px] text-[#9e9ea5]">{currentDataset.description}</p>
                </div>
                <button
                  onClick={() => {
                    setDrawerOpen(true);
                    sendToGemini('Give me a brief 3-bullet operational summary of the current forecast and any inventory risk.');
                  }}
                  className="self-start sm:self-auto px-3 py-1.5 rounded-md border border-[#242428] bg-[#161618] hover:bg-[#1c1c1f] text-[12px] text-[#ededec]"
                >
                  Generate insight
                </button>
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#242428] rounded-lg bg-[#161618] divide-y lg:divide-y-0 lg:divide-x divide-[#242428]">
                <div className="p-4">
                  <div className="text-[12px] text-[#9e9ea5]">Total Sales</div>
                  <div className="mt-1 text-xl font-medium tabular-nums">{fmtCurrency(kpis.totalSales)}</div>
                  <div className={`mt-1 text-[12px] tabular-nums ${kpis.deltaPct >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {kpis.deltaPct >= 0 ? '+' : ''}{kpis.deltaPct.toFixed(1)}% vs forecast
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-[12px] text-[#9e9ea5]">Total Forecast</div>
                  <div className="mt-1 text-xl font-medium tabular-nums">{fmtCurrency(kpis.totalForecast)}</div>
                  <div className="mt-1 text-[12px] text-[#7a7a82] tabular-nums">
                    Avg {fmtCurrency(kpis.avgWeekly)} / wk
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-[12px] text-[#9e9ea5]">Forecast Error (MAPE)</div>
                  <div className="mt-1 text-xl font-medium tabular-nums">{kpis.mape.toFixed(2)}%</div>
                  <div className="mt-1 text-[12px] text-[#7a7a82]">Across {filteredRows.length} weeks</div>
                </div>
                <div className="p-4">
                  <div className="text-[12px] text-[#9e9ea5]">Peak Week</div>
                  <div className="mt-1 text-xl font-medium tabular-nums">{fmtCurrency(kpis.peak?.sales || 0)}</div>
                  <div className="mt-1 text-[12px] text-[#7a7a82] tabular-nums">{kpis.peak?.date}</div>
                </div>
              </div>

              {/* Historical vs Forecast Chart */}
              <div className="border border-[#242428] rounded-lg bg-[#161618] p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-[13px] font-medium">Actual Sales vs Forecast</h2>
                  <div className="flex items-center gap-4 text-[11px] text-[#9e9ea5]">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-0.5 bg-[#ededec]" /> Actual
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-0.5 bg-[#71717a]" /> Forecast
                    </span>
                  </div>
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={filteredRows}>
                      <CartesianGrid stroke="#242428" strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="date" stroke="#71717a" fontSize={11} tickFormatter={(v) => v.slice(5)} />
                      <YAxis stroke="#71717a" fontSize={11} tickFormatter={(v) => v >= 1e6 ? `${(v/1e6).toFixed(1)}M` : `${Math.round(v/1000)}k`} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#111113', borderColor: '#242428', fontSize: 12 }}
                        labelStyle={{ color: '#9e9ea5' }}
                      />
                      {filteredRows.filter((r) => r.holiday === 1).map((r) => (
                        <ReferenceLine key={r.date} x={r.date} stroke="#3f3f46" strokeDasharray="2 2" />
                      ))}
                      <Line type="monotone" dataKey="sales" name="Actual" stroke="#ededec" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="forecast" name="Forecast" stroke="#71717a" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          {/* MODEL EVALUATION */}
          {activeView === 'models' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-lg font-medium tracking-tight">Model Evaluation</h1>
                <p className="text-[13px] text-[#9e9ea5]">Benchmark comparison across regular and peak holiday weeks.</p>
              </div>
              <div className="border border-[#242428] rounded-lg bg-[#161618] p-4">
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MODEL_METRICS}>
                      <CartesianGrid stroke="#242428" strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="model" stroke="#71717a" fontSize={11} />
                      <YAxis stroke="#71717a" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: '#111113', borderColor: '#242428', fontSize: 12 }} />
                      <Bar dataKey="wmaeRegular" name="WMAE (Regular)" fill="#ededec" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="wmaePeak" name="WMAE (Peak)" fill="#52525b" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="border border-[#242428] rounded-lg bg-[#161618] overflow-x-auto">
                <table className="w-full text-[13px] text-left">
                  <thead className="border-b border-[#242428] text-[#9e9ea5] text-[12px]">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Model</th>
                      <th className="py-2.5 px-4 font-medium text-right">WMAE Regular</th>
                      <th className="py-2.5 px-4 font-medium text-right">WMAE Peak</th>
                      <th className="py-2.5 px-4 font-medium text-right">RMSE</th>
                      <th className="py-2.5 px-4 font-medium text-right">MAE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#242428] tabular-nums">
                    {MODEL_METRICS.map((m) => (
                      <tr key={m.model} className="hover:bg-[#1c1c1f]">
                        <td className="py-2.5 px-4 font-medium">{m.model}</td>
                        <td className="py-2.5 px-4 text-right">{fmtCurrency(m.wmaeRegular)}</td>
                        <td className="py-2.5 px-4 text-right">{fmtCurrency(m.wmaePeak)}</td>
                        <td className="py-2.5 px-4 text-right">{fmtCurrency(m.rmse)}</td>
                        <td className="py-2.5 px-4 text-right">{fmtCurrency(m.mae)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* WHAT-IF SIMULATOR */}
          {activeView === 'simulator' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h1 className="text-lg font-medium tracking-tight">What-If Simulator</h1>
                  <p className="text-[13px] text-[#9e9ea5]">Test pricing, promotions, and macro conditions against the baseline forecast.</p>
                </div>
                <button
                  onClick={() => {
                    setDrawerOpen(true);
                    sendToGemini('Analyze my current What-If scenario and suggest one practical adjustment to reduce holding cost risk.');
                  }}
                  className="self-start sm:self-auto px-3 py-1.5 rounded-md border border-[#242428] bg-[#161618] hover:bg-[#1c1c1f] text-[12px]"
                >
                  Ask Gemini to optimize
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="border border-[#242428] rounded-lg bg-[#161618] p-4 space-y-4 text-[13px]">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#9e9ea5]">Promo / Markdown</span>
                      <span className="tabular-nums">{simPromo}%</span>
                    </div>
                    <input type="range" min="0" max="40" value={simPromo} onChange={(e) => setSimPromo(Number(e.target.value))} className="w-full accent-[#ededec]" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#9e9ea5]">Holiday Week</span>
                    <button
                      onClick={() => setSimHoliday((v) => !v)}
                      className={`px-2.5 py-1 rounded text-[12px] border ${simHoliday ? 'bg-[#ededec] text-[#0f0f10] border-[#ededec]' : 'bg-[#111113] text-[#9e9ea5] border-[#242428]'}`}
                    >
                      {simHoliday ? 'On' : 'Off'}
                    </button>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#9e9ea5]">Fuel / Shipping</span>
                      <span className="tabular-nums">${simFuel.toFixed(2)}</span>
                    </div>
                    <input type="range" min="2.5" max="5.0" step="0.05" value={simFuel} onChange={(e) => setSimFuel(Number(e.target.value))} className="w-full accent-[#ededec]" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#9e9ea5]">Unemployment</span>
                      <span className="tabular-nums">{simUnemployment.toFixed(1)}%</span>
                    </div>
                    <input type="range" min="2.5" max="10.0" step="0.1" value={simUnemployment} onChange={(e) => setSimUnemployment(Number(e.target.value))} className="w-full accent-[#ededec]" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#9e9ea5]">CPI Index</span>
                      <span className="tabular-nums">{simCpi}</span>
                    </div>
                    <input type="range" min="190" max="240" value={simCpi} onChange={(e) => setSimCpi(Number(e.target.value))} className="w-full accent-[#ededec]" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#9e9ea5]">Temperature</span>
                      <span className="tabular-nums">{simTemp}°F</span>
                    </div>
                    <input type="range" min="20" max="100" value={simTemp} onChange={(e) => setSimTemp(Number(e.target.value))} className="w-full accent-[#ededec]" />
                  </div>
                </div>

                <div className="lg:col-span-2 space-y-4">
                  <div className="grid grid-cols-3 border border-[#242428] rounded-lg bg-[#161618] divide-x divide-[#242428]">
                    <div className="p-3.5">
                      <div className="text-[11px] text-[#9e9ea5]">Demand Multiplier</div>
                      <div className="mt-1 text-lg font-medium tabular-nums">{simMultiplier.toFixed(2)}×</div>
                    </div>
                    <div className="p-3.5">
                      <div className="text-[11px] text-[#9e9ea5]">Revenue Delta</div>
                      <div className={`mt-1 text-lg font-medium tabular-nums ${simDeltaRevenue >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {simDeltaRevenue >= 0 ? '+' : ''}{fmtCurrency(simDeltaRevenue)}
                      </div>
                    </div>
                    <div className="p-3.5">
                      <div className="text-[11px] text-[#9e9ea5]">Est. Holding Impact</div>
                      <div className="mt-1 text-lg font-medium tabular-nums">{fmtCurrency(simHoldingCostImpact)}</div>
                    </div>
                  </div>
                  <div className="border border-[#242428] rounded-lg bg-[#161618] p-4 h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={simChartData}>
                        <CartesianGrid stroke="#242428" strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" stroke="#71717a" fontSize={11} />
                        <YAxis stroke="#71717a" fontSize={11} tickFormatter={(v) => v >= 1e6 ? `${(v/1e6).toFixed(1)}M` : `${Math.round(v/1000)}k`} />
                        <Tooltip contentStyle={{ backgroundColor: '#111113', borderColor: '#242428', fontSize: 12 }} />
                        <Line type="monotone" dataKey="baseline" name="Baseline" stroke="#71717a" strokeDasharray="4 4" dot={false} />
                        <Line type="monotone" dataKey="simulated" name="Simulated" stroke="#ededec" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DATA EXPLORER & CSV UPLOAD */}
          {activeView === 'data' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h1 className="text-lg font-medium tracking-tight">Data Explorer & CSV Upload</h1>
                  <p className="text-[13px] text-[#9e9ea5]">Upload your own CSV (`date`, `sales`, optional `category`/`holiday`/`promo`).</p>
                </div>
                <button
                  onClick={exportCsv}
                  className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#242428] bg-[#161618] hover:bg-[#1c1c1f] text-[12px]"
                >
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </button>
              </div>

              <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handleCsvUpload(e.dataTransfer.files?.[0]);
                }}
                className="flex flex-col items-center justify-center border border-dashed border-[#3f3f46] rounded-lg bg-[#161618] hover:bg-[#1a1a1d] p-8 cursor-pointer transition-colors text-center"
              >
                <Upload className="w-5 h-5 text-[#9e9ea5] mb-2" />
                <div className="text-[13px] font-medium">Drop a CSV file here, or click to browse</div>
                <div className="text-[12px] text-[#7a7a82] mt-1">Columns recognized: date, sales, category/store, holiday, promo</div>
                <input
                  type="file"
                  accept=".csv,text/csv"
                  className="hidden"
                  onChange={(e) => handleCsvUpload(e.target.files?.[0])}
                />
              </label>

              {uploadStatus && (
                <div
                  className={`flex items-center gap-2 text-[12px] px-3 py-2 rounded-md border ${
                    uploadStatus.type === 'ok'
                      ? 'border-emerald-900 bg-emerald-950/40 text-emerald-300'
                      : 'border-red-900 bg-red-950/40 text-red-300'
                  }`}
                >
                  {uploadStatus.type === 'ok' ? <Check className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                  <span>{uploadStatus.text}</span>
                </div>
              )}

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#7a7a82] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by date or segment..."
                  className="w-full sm:w-72 bg-[#161618] border border-[#242428] rounded-md pl-8 pr-3 py-1.5 text-[13px] focus:outline-none focus:border-[#3f3f46]"
                />
              </div>

              <div className="border border-[#242428] rounded-lg bg-[#161618] overflow-x-auto">
                <table className="w-full text-[13px] text-left">
                  <thead className="border-b border-[#242428] text-[#9e9ea5] text-[12px]">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Date</th>
                      <th className="py-2.5 px-4 font-medium">Segment</th>
                      <th className="py-2.5 px-4 font-medium text-right">Sales</th>
                      <th className="py-2.5 px-4 font-medium text-right">Forecast</th>
                      <th className="py-2.5 px-4 font-medium text-right">Promo</th>
                      <th className="py-2.5 px-4 font-medium text-center">Holiday</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#242428] tabular-nums">
                    {explorerRows.map((r, i) => (
                      <tr key={i} className="hover:bg-[#1c1c1f]">
                        <td className="py-2 px-4">{r.date}</td>
                        <td className="py-2 px-4 text-[#9e9ea5]">{r.segment}</td>
                        <td className="py-2 px-4 text-right">{fmtCurrency(r.sales)}</td>
                        <td className="py-2 px-4 text-right">{fmtCurrency(r.forecast)}</td>
                        <td className="py-2 px-4 text-right">{r.promo}%</td>
                        <td className="py-2 px-4 text-center">{r.holiday ? 'Yes' : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* GEMINI ASSISTANT VIEW */}
          {activeView === 'assistant' && (
            <div className="flex flex-col h-[calc(100vh-8rem)] border border-[#242428] rounded-lg bg-[#161618]">
              <div className="px-4 py-3 border-b border-[#242428] flex items-center justify-between">
                <div>
                  <h1 className="text-[14px] font-medium">Gemini Assistant</h1>
                  <p className="text-[11px] text-[#9e9ea5]">Context attached: {currentDataset.name}</p>
                </div>
                <button
                  onClick={() => {
                    setTempKeyInput(apiKey);
                    setShowKeyModal(true);
                  }}
                  className="text-[12px] text-[#9e9ea5] hover:text-[#ededec] underline underline-offset-4"
                >
                  {apiKey ? 'Update API key' : 'Add API key'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 text-[13px]">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`max-w-[85%] rounded-md px-3 py-2 whitespace-pre-wrap leading-relaxed ${
                      m.role === 'user'
                        ? 'ml-auto bg-[#e5e7eb] text-[#0f0f10]'
                        : 'bg-[#111113] border border-[#242428] text-[#ededec]'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
                {chatLoading && <div className="text-[12px] text-[#7a7a82]">Thinking...</div>}
                <div ref={chatEndRef} />
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendToGemini();
                }}
                className="p-3 border-t border-[#242428] flex gap-2"
              >
                <input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask about your forecast, peak weeks, or inventory..."
                  className="flex-1 bg-[#111113] border border-[#242428] rounded-md px-3 py-2 text-[13px] focus:outline-none focus:border-[#3f3f46]"
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-md bg-[#e5e7eb] hover:bg-white text-[#0f0f10] text-[13px] font-medium flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* Cmd+K Slide-Over Gemini Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
          <div className="w-full max-w-md bg-[#111113] border-l border-[#242428] flex flex-col h-full">
            <div className="h-14 px-4 border-b border-[#242428] flex items-center justify-between">
              <span className="text-[13px] font-medium">Ask Gemini</span>
              <button onClick={() => setDrawerOpen(false)} className="text-[#9e9ea5] hover:text-[#ededec]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-[13px]">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`rounded-md px-3 py-2 whitespace-pre-wrap leading-relaxed ${
                    m.role === 'user'
                      ? 'ml-8 bg-[#e5e7eb] text-[#0f0f10]'
                      : 'mr-4 bg-[#161618] border border-[#242428]'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {chatLoading && <div className="text-[12px] text-[#7a7a82]">Thinking...</div>}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendToGemini();
              }}
              className="p-3 border-t border-[#242428] flex gap-2"
            >
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-[#161618] border border-[#242428] rounded-md px-3 py-2 text-[13px] focus:outline-none focus:border-[#3f3f46]"
              />
              <button type="submit" className="px-3 py-2 rounded-md bg-[#e5e7eb] text-[#0f0f10]">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-sm border border-[#242428] rounded-lg bg-[#161618] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-medium">Gemini API Key</h2>
              <button onClick={() => setShowKeyModal(false)} className="text-[#9e9ea5] hover:text-[#ededec]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[12px] text-[#9e9ea5] leading-relaxed">
              Your key is stored only in your browser&apos;s localStorage and sent directly to Google&apos;s Gemini API.
            </p>
            <input
              type="password"
              value={tempKeyInput}
              onChange={(e) => setTempKeyInput(e.target.value)}
              placeholder="AIza..."
              className="w-full bg-[#111113] border border-[#242428] rounded-md px-3 py-2 text-[13px] focus:outline-none focus:border-[#3f3f46]"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowKeyModal(false)}
                className="px-3 py-1.5 rounded-md border border-[#242428] text-[12px] text-[#9e9ea5] hover:text-[#ededec]"
              >
                Cancel
              </button>
              <button
                onClick={saveApiKey}
                className="px-3 py-1.5 rounded-md bg-[#e5e7eb] text-[#0f0f10] text-[12px] font-medium"
              >
                Save key
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

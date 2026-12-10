"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { openChat } from "@/lib/chat-constants";

type UnitMode = "in" | "mm";

interface Preset {
  label: string;
  sampleCount: number;
  sampleWidthIn: number;
  doubleRatioPct: number;
  note: string;
}

const PRESETS: Preset[] = [
  {
    label: "Vintage Singles (Unsleeved)",
    sampleCount: 20,
    sampleWidthIn: 3.4,
    doubleRatioPct: 10,
    note: "0.17 in (4.3 mm) / LP",
  },
  {
    label: "Mixed Collection (3 mil Poly)",
    sampleCount: 20,
    sampleWidthIn: 4.8,
    doubleRatioPct: 30,
    note: "0.24 in (6.1 mm) / LP",
  },
  {
    label: "Modern 180g + 4 mil Gatefolds",
    sampleCount: 20,
    sampleWidthIn: 6.4,
    doubleRatioPct: 55,
    note: "0.32 in (8.1 mm) / LP",
  },
  {
    label: "Audiophile Double & Box Heavy",
    sampleCount: 15,
    sampleWidthIn: 6.0,
    doubleRatioPct: 75,
    note: "0.40 in (10.2 mm) / LP",
  },
];

export default function RecordShelfCalculator() {
  const [unit, setUnit] = useState<UnitMode>("in");
  const [sampleCount, setSampleCount] = useState<number>(20);
  const [sampleWidth, setSampleWidth] = useState<number>(4.8);
  const [currentRecords, setCurrentRecords] = useState<number>(320);
  const [doubleLpPct, setDoubleLpPct] = useState<number>(30);
  const [monthlyAdditions, setMonthlyAdditions] = useState<number>(4);
  const [horizonMonths, setHorizonMonths] = useState<number>(24);
  const [slackPct, setSlackPct] = useState<number>(12);
  const [dividerCount, setDividerCount] = useState<number>(26);
  const [dividerThicknessMm, setDividerThicknessMm] = useState<number>(1.0);
  const [bayWidthIn, setBayWidthIn] = useState<number>(13.25);

  function switchUnit(next: UnitMode) {
    if (next === unit) return;
    if (next === "mm") {
      setSampleWidth(Number((sampleWidth * 25.4).toFixed(1)));
    } else {
      setSampleWidth(Number((sampleWidth / 25.4).toFixed(2)));
    }
    setUnit(next);
  }

  function applyPreset(preset: Preset) {
    setSampleCount(preset.sampleCount);
    setSampleWidth(
      unit === "in"
        ? preset.sampleWidthIn
        : Number((preset.sampleWidthIn * 25.4).toFixed(1))
    );
    setDoubleLpPct(preset.doubleRatioPct);
  }

  const calc = useMemo(() => {
    const safeSampleCount = Math.max(1, sampleCount);
    const sampleIn = unit === "in" ? Math.max(0.5, sampleWidth) : Math.max(10, sampleWidth) / 25.4;
    const thicknessInPerLp = sampleIn / safeSampleCount;
    const thicknessMmPerLp = thicknessInPerLp * 25.4;

    const plannedAdditions = Math.max(0, monthlyAdditions) * Math.max(0, horizonMonths);
    const futureTotalRecords = Math.max(1, currentRecords) + plannedAdditions;

    const dividersIn = (Math.max(0, dividerCount) * Math.max(0, dividerThicknessMm)) / 25.4;
    const slackMultiplier = 1 + Math.max(0, slackPct) / 100;

    const currentNetIn = currentRecords * thicknessInPerLp;
    const currentTotalIn = currentNetIn * slackMultiplier + dividersIn;
    const currentFeet = currentTotalIn / 12;
    const currentCm = currentTotalIn * 2.54;

    const futureNetIn = futureTotalRecords * thicknessInPerLp;
    const futureTotalIn = futureNetIn * slackMultiplier + dividersIn;
    const futureFeet = futureTotalIn / 12;
    const futureCm = futureTotalIn * 2.54;

    const safeBayIn = Math.max(6, bayWidthIn);
    const usableBayIn = safeBayIn / slackMultiplier;
    const lpsPerBay = Math.max(1, Math.floor(usableBayIn / thicknessInPerLp));
    const lpsPerFoot = Math.max(1, Math.floor((12 / slackMultiplier) / thicknessInPerLp));

    const cubesNow = Math.ceil(currentTotalIn / safeBayIn);
    const cubesFuture = Math.ceil(futureTotalIn / safeBayIn);

    // Empirical weight estimate: single LP ~0.52 lb, double/180g gatefold ~0.92 lb
    const doubleFrac = Math.min(1, Math.max(0, doubleLpPct / 100));
    const avgWeightLb = (1 - doubleFrac) * 0.52 + doubleFrac * 0.92;
    const weightNowLb = currentRecords * avgWeightLb;
    const weightFutureLb = futureTotalRecords * avgWeightLb;
    const weightPerFootLb = lpsPerFoot * avgWeightLb;

    return {
      thicknessInPerLp,
      thicknessMmPerLp,
      plannedAdditions,
      futureTotalRecords,
      currentTotalIn,
      currentFeet,
      currentCm,
      futureTotalIn,
      futureFeet,
      futureCm,
      lpsPerBay,
      lpsPerFoot,
      cubesNow,
      cubesFuture,
      weightNowLb,
      weightFutureLb,
      weightFutureKg: weightFutureLb * 0.453592,
      weightPerFootLb,
      dividersIn,
    };
  }, [
    unit,
    sampleCount,
    sampleWidth,
    currentRecords,
    doubleLpPct,
    monthlyAdditions,
    horizonMonths,
    slackPct,
    dividerCount,
    dividerThicknessMm,
    bayWidthIn,
  ]);

  const loadWarning =
    calc.weightPerFootLb > 32
      ? "Heavy Load (>32 lb/ft): Use solid hardwood, steel frame, or 13.25 in cube dividers—avoid 30+ in unsupported particleboard spans."
      : "Standard Load: Safe on quality 13-inch cube shelves and braced hardwood bookcases.";

  return (
    <section
      id="calculator"
      className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-5">
        <div>
          <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            Empirical Sample Method — No Generic LP Averages
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
            Vinyl Record Shelf Space &amp; Growth Calculator
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Pull 10 to 25 sleeved records from your shelf, measure the stack width, and get exact linear shelf length for today and upcoming purchases.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-stone-300 bg-stone-100 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => switchUnit("in")}
            className={`rounded-md px-3 py-1.5 transition cursor-pointer ${
              unit === "in"
                ? "bg-stone-900 text-amber-300 shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            Inches (in)
          </button>
          <button
            type="button"
            onClick={() => switchUnit("mm")}
            className={`rounded-md px-3 py-1.5 transition cursor-pointer ${
              unit === "mm"
                ? "bg-stone-900 text-amber-300 shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            Millimeters (mm)
          </button>
        </div>
      </div>

      {/* Quick Empirical Presets */}
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
          Quick Reference Sample Presets (Click to Pre-Fill, Then Enter Your Own Ruler Measure)
        </p>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(p)}
              className="rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-2.5 text-left transition hover:border-amber-400 hover:bg-amber-50/60 cursor-pointer"
            >
              <span className="block text-xs font-bold text-stone-900">
                {p.label}
              </span>
              <span className="block text-[11px] text-stone-500 mt-0.5">
                {p.note}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Inputs */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">
              Step 1 · Measure Your Sleeved Record Sample
            </h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-stone-700">
                  Records in Measured Sample
                </span>
                <input
                  type="number"
                  min={5}
                  max={100}
                  value={sampleCount}
                  onChange={(e) => setSampleCount(Number(e.target.value) || 1)}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-900 focus:border-amber-600 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-stone-700">
                  Measured Sample Width ({unit})
                </span>
                <input
                  type="number"
                  step={unit === "in" ? 0.1 : 1}
                  min={unit === "in" ? 1 : 20}
                  value={sampleWidth}
                  onChange={(e) => setSampleWidth(Number(e.target.value) || 0.5)}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-900 focus:border-amber-600 focus:outline-none"
                />
              </label>
            </div>
            <p className="mt-2 text-xs text-stone-600">
              Empirical density:{" "}
              <strong className="text-stone-900">
                {calc.thicknessInPerLp.toFixed(3)} in ({calc.thicknessMmPerLp.toFixed(2)} mm) per album
              </strong>{" "}
              · ~{calc.lpsPerFoot} LPs/linear ft (including {slackPct}% browsing slack)
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-stone-700">
                Current Collection Size (Albums)
              </span>
              <input
                type="number"
                min={10}
                max={20000}
                value={currentRecords}
                onChange={(e) => setCurrentRecords(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm font-semibold text-stone-900 focus:border-amber-600 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-stone-700">
                Double / Gatefold LP Share ({doubleLpPct}%)
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={doubleLpPct}
                onChange={(e) => setDoubleLpPct(Number(e.target.value))}
                className="mt-2.5 w-full accent-amber-700"
              />
              <span className="block text-[11px] text-stone-500">
                Refines weight load (single ~0.52 lb vs 2LP gatefold ~0.92 lb)
              </span>
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-stone-700">
                Planned Additions (LPs / Month)
              </span>
              <input
                type="number"
                min={0}
                max={200}
                value={monthlyAdditions}
                onChange={(e) => setMonthlyAdditions(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm font-semibold text-stone-900 focus:border-amber-600 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-stone-700">
                Growth Horizon (Months)
              </span>
              <select
                value={horizonMonths}
                onChange={(e) => setHorizonMonths(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-900 focus:border-amber-600 focus:outline-none"
              >
                <option value={6}>6 Months (+{monthlyAdditions * 6} LPs)</option>
                <option value={12}>1 Year (+{monthlyAdditions * 12} LPs)</option>
                <option value={24}>2 Years (+{monthlyAdditions * 24} LPs)</option>
                <option value={36}>3 Years (+{monthlyAdditions * 36} LPs)</option>
                <option value={60}>5 Years (+{monthlyAdditions * 60} LPs)</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-stone-700">
                Browsing Slack / Finger Room ({slackPct}%)
              </span>
              <select
                value={slackPct}
                onChange={(e) => setSlackPct(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-900 focus:border-amber-600 focus:outline-none"
              >
                <option value={8}>8% — Tight Archival Storage</option>
                <option value={12}>12% — Balanced Daily Browsing (Recommended)</option>
                <option value={15}>15% — Easy Spine Flip</option>
                <option value={20}>20% — Record-Store Loose Flip</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-stone-700">
                Shelf Bay / Cube Internal Width (in)
              </span>
              <select
                value={bayWidthIn}
                onChange={(e) => setBayWidthIn(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-900 focus:border-amber-600 focus:outline-none"
              >
                <option value={13.25}>13.25 in — Standard KALLAX Cube</option>
                <option value={12.75}>12.75 in — Compact Cube Organizer</option>
                <option value={14.5}>14.50 in — Wide Wood Record Cubby</option>
                <option value={24}>24.00 in — Solid Hardwood Media Bay</option>
                <option value={30}>30.00 in — Reinforced Steel / Studio Span</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-stone-700">
                A–Z or Genre Dividers Count
              </span>
              <input
                type="number"
                min={0}
                max={100}
                value={dividerCount}
                onChange={(e) => setDividerCount(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm font-semibold text-stone-900 focus:border-amber-600 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-stone-700">
                Divider Material Thickness
              </span>
              <select
                value={dividerThicknessMm}
                onChange={(e) => setDividerThicknessMm(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-900 focus:border-amber-600 focus:outline-none"
              >
                <option value={0.8}>0.8 mm — Archival Polypropylene</option>
                <option value={1.0}>1.0 mm — Heavy Plastic / Acrylic Tab</option>
                <option value={3.0}>3.0 mm — Laser-Cut Birch Plywood</option>
                <option value={6.0}>6.0 mm — Solid Hardwood Block</option>
              </select>
            </label>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-5 rounded-2xl bg-stone-950 p-6 text-white flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Empirical Shelf Plan Results
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-stone-900 p-3.5 border border-stone-800">
                <span className="block text-[11px] text-stone-400">
                  Shelf Length Today ({currentRecords} LPs)
                </span>
                <span className="mt-1 block font-serif text-2xl font-bold text-white">
                  {calc.currentTotalIn.toFixed(1)} in
                </span>
                <span className="block text-xs text-stone-400 mt-0.5">
                  {calc.currentFeet.toFixed(2)} ft · {calc.currentCm.toFixed(0)} cm
                </span>
              </div>

              <div className="rounded-xl bg-amber-950/60 p-3.5 border border-amber-600/40">
                <span className="block text-[11px] text-amber-300">
                  With Growth ({calc.futureTotalRecords} LPs)
                </span>
                <span className="mt-1 block font-serif text-2xl font-bold text-amber-300">
                  {calc.futureTotalIn.toFixed(1)} in
                </span>
                <span className="block text-xs text-amber-200/80 mt-0.5">
                  {calc.futureFeet.toFixed(2)} ft · {calc.futureCm.toFixed(0)} cm
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                <span className="text-stone-400">Real Capacity / {bayWidthIn}&quot; Bay</span>
                <span className="font-semibold text-white">~{calc.lpsPerBay} LPs / bay</span>
              </div>
              <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                <span className="text-stone-400">Bays / Cubes Needed Today</span>
                <span className="font-semibold text-white">{calc.cubesNow} bays</span>
              </div>
              <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                <span className="text-stone-400">Bays / Cubes After +{calc.plannedAdditions} LPs</span>
                <span className="font-bold text-amber-400">{calc.cubesFuture} bays</span>
              </div>
              <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                <span className="text-stone-400">Divider Footprint ({dividerCount} tabs)</span>
                <span className="font-semibold text-white">+{calc.dividersIn.toFixed(2)} in</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-stone-400">Projected Collection Weight</span>
                <span className="font-semibold text-white">
                  {calc.weightFutureLb.toFixed(0)} lbs ({calc.weightFutureKg.toFixed(0)} kg)
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-stone-900/90 border border-stone-800 p-3 text-xs leading-relaxed text-stone-300">
              <strong className="text-amber-400">Structural Check ({calc.weightPerFootLb.toFixed(1)} lb/ft):</strong>{" "}
              {loadWarning}
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <Link
              href="/vinyl-storage-furniture-shelving/"
              className="block w-full rounded-xl bg-amber-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-amber-500"
            >
              Compare Shelving for {calc.cubesFuture} Bays →
            </Link>
            <button
              type="button"
              onClick={() =>
                openChat(
                  `My sample of ${sampleCount} sleeved LPs measures ${sampleWidth} ${unit}. I have ${currentRecords} records (${doubleLpPct}% double gatefolds) and buy ${monthlyAdditions}/month. I need ${calc.cubesFuture} bays of ${bayWidthIn} in. What shelving, dividers, and outer sleeves do you recommend?`
                )
              }
              className="block w-full rounded-xl border border-stone-700 bg-stone-900 px-4 py-2.5 text-center text-xs font-semibold text-amber-300 transition hover:bg-stone-800 cursor-pointer"
            >
              Ask Vinyl Shelf AI About This Plan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

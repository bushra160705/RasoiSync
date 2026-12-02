import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  IndianRupee,
  ShoppingBasket,
  CalendarCheck,
  ShoppingCart,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { SHOWCASE_MODES } from '../data/recipes';
import { usePantry } from '../context/PantryContext';
import { FadeInUp, StaggerList, StaggerItem, InteractiveCard } from '../components/MotionPrimitives';
import Hero3DScene from '../components/Hero3DScene';

const WIPE_EASE = [0.65, 0, 0.35, 1];

export default function Home() {
  const { selectedIngredients, mealPlans, shoppingList } = usePantry();

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [autoplayPaused, setAutoplayPaused] = useState(false);
  const touchStartX = useRef(null);

  const goToSlide = useCallback((nextIndex, dir = 1) => {
    setDirection(dir);
    setActiveIndex((nextIndex + SHOWCASE_MODES.length) % SHOWCASE_MODES.length);
  }, []);

  const handleUserSelect = useCallback(
    (nextIndex, dir) => {
      setAutoplayPaused(true);
      goToSlide(nextIndex, dir);
    },
    [goToSlide]
  );

  useEffect(() => {
    if (autoplayPaused) return undefined;
    const timer = setInterval(() => {
      goToSlide(activeIndex + 1, 1);
    }, 5200);
    return () => clearInterval(timer);
  }, [activeIndex, autoplayPaused, goToSlide]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleUserSelect(activeIndex + 1, 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleUserSelect(activeIndex - 1, -1);
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        handleUserSelect(activeIndex + 1, 1);
      } else {
        handleUserSelect(activeIndex - 1, -1);
      }
    }
    touchStartX.current = null;
  };

  const currentMode = SHOWCASE_MODES[activeIndex];
  const pendingGroceries = shoppingList.filter((item) => !item.bought).length;
  const totalSavings = mealPlans.reduce(
    (sum, item) => sum + (Number(item.estimated_savings_inr) || 0),
    0
  );

  const kpis = [
    {
      label: 'Pantry Items Selected',
      value: selectedIngredients.length,
      icon: ShoppingBasket,
      note: 'Ready to match recipes',
    },
    {
      label: 'Weekly Meals Planned',
      value: mealPlans.length,
      icon: CalendarCheck,
      note: 'Synced to Mon–Sun schedule',
    },
    {
      label: 'Missing Groceries',
      value: pendingGroceries,
      icon: ShoppingCart,
      note: 'Pending on shopping list',
    },
    {
      label: 'Est. Savings',
      value: `₹${totalSavings.toLocaleString('en-IN')}`,
      icon: IndianRupee,
      note: 'Saved vs. daily takeout',
    },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Editorial Hero */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <FadeInUp className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fafafa] border border-[#e0e0e0] text-xs font-semibold tracking-wide text-[#080808]/80">
              <Sparkles className="w-3.5 h-3.5 text-[#146ef5]" strokeWidth={1.75} />
              <span>PANTRY-FIRST MEAL PLANNING</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#080808] leading-[1.1]">
              Cook what is already in your kitchen. Waste nothing.
            </h1>
            <p className="text-base sm:text-lg text-[#080808]/70 leading-relaxed max-w-2xl">
              Select the ingredients on your shelf to surface matched recipes, schedule your week
              in seconds, and auto-generate a clean grocery list for only what is missing.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/workspace"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#146ef5] hover:bg-[#2f7bf6] text-white text-sm font-semibold shadow-md transition-colors min-h-[44px]"
              >
                <span>Start Matching Pantry</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
              <Link
                to="/analytics"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-white hover:bg-[#fafafa] text-[#080808] border border-[#e0e0e0] text-sm font-semibold transition-colors min-h-[44px]"
              >
                <span>View Weekly Planner</span>
              </Link>
            </div>
          </FadeInUp>

          <div className="lg:col-span-5">
            <Hero3DScene />
          </div>
        </div>

        {/* 4-Mode Meal Showcase Slider */}
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-label="4-Mode Meal Showcase Slider"
          className="outline-none focus-visible:ring-2 focus-visible:ring-[#146ef5] rounded-xl border border-[#e0e0e0] bg-[#fafafa] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.06)] overflow-hidden"
        >
          {/* Sliding Underline Tabs & Arrow Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-white border-b border-[#e0e0e0]">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {SHOWCASE_MODES.map((mode, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => handleUserSelect(idx, idx > activeIndex ? 1 : -1)}
                    className={`relative px-3 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors min-h-[44px] ${
                      isActive ? 'text-[#146ef5]' : 'text-[#080808]/65 hover:text-[#080808]'
                    }`}
                  >
                    <span>{mode.tabLabel}</span>
                    {isActive && (
                      <motion.span
                        layoutId="hero-slider-underline"
                        transition={{ duration: 0.35, ease: WIPE_EASE }}
                        className="absolute left-2 right-2 bottom-0 h-0.5 bg-[#146ef5] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2">
              <span className="text-xs font-medium text-[#080808]/50 tabular-nums mr-1">
                0{activeIndex + 1} / 0{SHOWCASE_MODES.length}
              </span>
              <button
                type="button"
                onClick={() => handleUserSelect(activeIndex - 1, -1)}
                aria-label="Previous mode"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#e0e0e0] bg-white hover:bg-[#f3f3f3] text-[#080808] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => handleUserSelect(activeIndex + 1, 1)}
                aria-label="Next mode"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#e0e0e0] bg-white hover:bg-[#f3f3f3] text-[#080808] transition-colors"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Measured Horizontal Panel-Wipe Stage */}
          <div className="relative overflow-hidden min-h-[290px] sm:min-h-[260px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentMode.id}
                initial={{
                  clipPath: direction >= 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)',
                  opacity: 0.65,
                }}
                animate={{
                  clipPath: 'inset(0 0% 0 0%)',
                  opacity: 1,
                }}
                exit={{
                  clipPath: direction >= 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
                  opacity: 0.65,
                }}
                transition={{ duration: 0.55, ease: WIPE_EASE }}
                className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-block text-xs font-semibold tracking-wider text-[#146ef5]">
                    {currentMode.eyebrow}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#080808]">
                    {currentMode.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#080808]/70 leading-relaxed max-w-xl">
                    {currentMode.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold bg-amber-500/10 text-amber-700 border border-amber-500/25 tabular-nums">
                      <Clock className="w-3.5 h-3.5" strokeWidth={1.75} />
                      {currentMode.cookWindow}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/25 tabular-nums">
                      <IndianRupee className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Avg. {currentMode.avgSavings} saved/meal
                    </span>
                  </div>
                </div>

                {/* Parallax Card & Badge Entrance */}
                <motion.div
                  initial={{ opacity: 0, x: direction >= 0 ? 28 : -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: WIPE_EASE }}
                  className="lg:col-span-5 bg-white border border-[#e0e0e0] rounded-lg p-5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.06)] space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#080808]/50">
                        Featured Dish
                      </p>
                      <h3 className="text-lg font-bold text-[#080808] mt-0.5">
                        {currentMode.featuredRecipe}
                      </h3>
                    </div>
                    <span className="rounded-full px-3 py-1 text-xs font-semibold bg-[#146ef5]/10 text-[#146ef5] border border-[#146ef5]/20">
                      {currentMode.accentTag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#080808]/60">Core Pantry Staples</p>
                    <div className="flex flex-wrap gap-1.5">
                      {currentMode.highlights.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/25"
                        >
                          <CheckCircle2 className="w-3 h-3" strokeWidth={1.75} />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-1 border-t border-[#e0e0e0] flex items-center justify-between">
                    <span className="text-xs text-[#080808]/60">
                      {autoplayPaused ? 'Autoplay paused' : 'Auto-cycling modes'}
                    </span>
                    <Link
                      to="/workspace"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#146ef5] hover:text-[#2f7bf6] min-h-[44px]"
                    >
                      <span>Match in Pantry</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Top KPI Metric Cards */}
      <section aria-label="Pantry and Planner Metrics" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-tight text-[#080808]">Live Kitchen Snapshot</h2>
          <Link
            to="/analytics"
            className="text-sm font-semibold text-[#146ef5] hover:text-[#2f7bf6] inline-flex items-center gap-1 min-h-[44px]"
          >
            <span>Open Insights</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>

        <StaggerList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map(({ label, value, icon: Icon, note }) => (
            <StaggerItem key={label}>
              <InteractiveCard className="p-5 h-full flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#080808]/60">
                    {label}
                  </span>
                  <span className="w-9 h-9 rounded-[4px] bg-[#fafafa] border border-[#e0e0e0] flex items-center justify-center text-[#146ef5]">
                    <Icon className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                </div>
                <div>
                  <p className="text-3xl font-extrabold tracking-tight text-[#080808] tabular-nums">
                    {value}
                  </p>
                  <p className="text-xs text-[#080808]/55 mt-1">{note}</p>
                </div>
              </InteractiveCard>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>
    </main>
  );
}

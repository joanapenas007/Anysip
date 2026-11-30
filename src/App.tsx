/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { getIngredientById, INGREDIENTS, RECIPES } from './data/drinksData';
import { DrinkCategory, ResultViewState, ScreenId } from './types/anysip';
import { IntroGate } from './components/IntroGate';
import { MobileBottomNav, TopNav } from './components/Navigation';
import { HomeScreen } from './components/screens/HomeScreen';
import { SelectorScreen } from './components/screens/SelectorScreen';
import { ResultsScreen, ScoredDrink } from './components/screens/ResultsScreen';
import { CatalogScreen } from './components/screens/CatalogScreen';
import { DetailScreen } from './components/screens/DetailScreen';
import { AboutScreen } from './components/screens/AboutScreen';

const SAMPLE_SELECTION = ['matcha', 'bebida-aveia', 'gelo', 'mel', 'lima'];

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('inicio');
  const [previousScreen, setPreviousScreen] = useState<Exclude<ScreenId, 'detalhe'>>('resultados');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedDrinkId, setSelectedDrinkId] = useState<string>(RECIPES[0].id);
  const [catalogCategory, setCatalogCategory] = useState<'Todas' | DrinkCategory>('Todas');
  const [resultViewState, setResultViewState] = useState<ResultViewState>('auto');

  const searchInputRef = useRef<HTMLInputElement>(null);

  const featuredIngredients = useMemo(
    () => INGREDIENTS.filter((item) => item.featuredOnHome),
    []
  );

  const scoredDrinks: ScoredDrink[] = useMemo(() => {
    if (selectedIds.length === 0) return [];

    return RECIPES.map((recipe) => {
      const totalCount = recipe.ingredients.length;
      const haveItems = recipe.ingredients.filter((ri) =>
        selectedIds.includes(ri.ingredientId)
      );
      const missingItems = recipe.ingredients.filter(
        (ri) => !selectedIds.includes(ri.ingredientId)
      );
      const haveCount = haveItems.length;
      const missingNames = missingItems
        .map((ri) => getIngredientById(ri.ingredientId)?.name)
        .filter((name): name is string => Boolean(name));

      return {
        recipe,
        haveCount,
        totalCount,
        missingNames,
        ratio: totalCount > 0 ? haveCount / totalCount : 0,
      };
    })
      .filter((entry) => entry.haveCount > 0)
      .sort((a, b) => {
        if (b.ratio !== a.ratio) return b.ratio - a.ratio;
        if (b.haveCount !== a.haveCount) return b.haveCount - a.haveCount;
        return a.missingNames.length - b.missingNames.length;
      });
  }, [selectedIds]);

  const activeRecipe = useMemo(
    () => RECIPES.find((r) => r.id === selectedDrinkId) ?? RECIPES[0],
    [selectedDrinkId]
  );

  const navigateTo = useCallback(
    (screen: ScreenId) => {
      if (screen !== 'resultados') {
        setResultViewState('auto');
      }
      if (currentScreen !== 'detalhe') {
        setPreviousScreen(currentScreen);
      }
      setCurrentScreen(screen);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [currentScreen]
  );

  const toggleIngredient = useCallback((id: string) => {
    setResultViewState('auto');
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const clearSelection = useCallback(() => {
    setResultViewState('auto');
    setSelectedIds([]);
  }, []);

  const loadSampleSelection = useCallback(() => {
    setResultViewState('auto');
    setSelectedIds(SAMPLE_SELECTION);
  }, []);

  const openDrinkDetail = useCallback(
    (drinkId: string) => {
      if (currentScreen !== 'detalhe') {
        setPreviousScreen(currentScreen);
      }
      setSelectedDrinkId(drinkId);
      setCurrentScreen('detalhe');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [currentScreen]
  );

  const handleQuickCategory = useCallback(
    (category: DrinkCategory) => {
      setCatalogCategory(category);
      navigateTo('receitas');
    },
    [navigateTo]
  );

  const handleInspectResultState = useCallback(
    (state: ResultViewState) => {
      if (state === 'sucesso' && selectedIds.length === 0) {
        setSelectedIds(SAMPLE_SELECTION);
      }
      setResultViewState(state);
      navigateTo('resultados');
    },
    [navigateTo, selectedIds.length]
  );

  useEffect(() => {
    if (showIntro) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if (e.key === 'Escape') {
        if (currentScreen === 'detalhe') {
          navigateTo(previousScreen);
        }
        return;
      }

      if (isInput) return;

      if (e.key === '1') navigateTo('inicio');
      else if (e.key === '2') navigateTo('seletor');
      else if (e.key === '3') navigateTo('resultados');
      else if (e.key === '4') navigateTo('receitas');
      else if (e.key === '5') navigateTo('sobre');
      else if (e.key === '/') {
        e.preventDefault();
        if (currentScreen !== 'seletor' && currentScreen !== 'receitas') {
          navigateTo('seletor');
        }
        setTimeout(() => searchInputRef.current?.focus(), 60);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIntro, currentScreen, navigateTo, previousScreen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-olive text-canvas">
        <AnimatePresence>
          {showIntro && (
            <IntroGate
              key="anysip-intro-gate"
              onEnterComplete={() => {
                setShowIntro(false);
                setCurrentScreen('inicio');
              }}
            />
          )}
        </AnimatePresence>

        <motion.div
          initial={false}
          animate={{
            opacity: showIntro ? 0 : 1,
            y: showIntro ? 16 : 0,
            scale: showIntro ? 0.985 : 1,
          }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen bg-olive text-canvas flex flex-col"
        >
        <TopNav
          currentScreen={currentScreen}
          onNavigate={navigateTo}
          selectedCount={selectedIds.length}
          matchCount={scoredDrinks.length}
          onBackFromDetail={() => navigateTo(previousScreen)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentScreen}-${currentScreen === 'detalhe' ? selectedDrinkId : ''}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {currentScreen === 'inicio' && (
                <HomeScreen
                  featuredIngredients={featuredIngredients}
                  selectedIds={selectedIds}
                  onToggleIngredient={toggleIngredient}
                  onNavigate={navigateTo}
                  onQuickCategory={handleQuickCategory}
                  matchCount={scoredDrinks.length}
                />
              )}

              {currentScreen === 'seletor' && (
                <SelectorScreen
                  ingredients={INGREDIENTS}
                  selectedIds={selectedIds}
                  onToggleIngredient={toggleIngredient}
                  onClearSelection={clearSelection}
                  onNavigate={navigateTo}
                  matchCount={scoredDrinks.length}
                  searchInputRef={searchInputRef}
                />
              )}

              {currentScreen === 'resultados' && (
                <ResultsScreen
                  selectedIds={selectedIds}
                  scoredDrinks={scoredDrinks}
                  viewState={resultViewState}
                  onSetViewState={setResultViewState}
                  onToggleIngredient={toggleIngredient}
                  onClearSelection={clearSelection}
                  onLoadSampleSelection={loadSampleSelection}
                  onSelectDrink={openDrinkDetail}
                  onNavigate={navigateTo}
                />
              )}

              {currentScreen === 'receitas' && (
                <CatalogScreen
                  recipes={RECIPES}
                  selectedIngredientIds={selectedIds}
                  initialCategory={catalogCategory}
                  onSelectDrink={openDrinkDetail}
                  searchInputRef={searchInputRef}
                />
              )}

              {currentScreen === 'detalhe' && (
                <DetailScreen
                  recipe={activeRecipe}
                  selectedIngredientIds={selectedIds}
                  onBack={() => navigateTo(previousScreen)}
                  onNavigate={navigateTo}
                />
              )}

              {currentScreen === 'sobre' && (
                <AboutScreen
                  onInspectResultState={handleInspectResultState}
                  onNavigate={navigateTo}
                  onReplayIntro={() => setShowIntro(true)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Quiet Desktop Footer */}
        <footer className="hidden md:block border-t border-canvas/15 bg-olive">
          <div className="max-w-[1280px] mx-auto px-8 py-5 flex items-center justify-between text-[12px] text-canvas/70">
            <span>anysip · smoothies, matcha, cafés e cocktails · exemplo</span>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setShowIntro(true)}
                className="hover:text-lime underline underline-offset-4 cursor-pointer"
              >
                Rever entrada
              </button>
              <button
                type="button"
                onClick={() => navigateTo('sobre')}
                className="hover:text-lime underline underline-offset-4 cursor-pointer"
              >
                Créditos e estados
              </button>
            </div>
          </div>
        </footer>

        <MobileBottomNav currentScreen={currentScreen} onNavigate={navigateTo} />
      </motion.div>
      </div>
    </MotionConfig>
  );
}

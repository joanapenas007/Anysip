import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { DRINK_CATEGORIES, getIngredientById } from '../../data/drinksData';
import { DrinkCategory, DrinkRecipe } from '../../types/anysip';
import { MediaFrame } from '../MediaFrame';

interface CatalogScreenProps {
  recipes: DrinkRecipe[];
  selectedIngredientIds: string[];
  initialCategory?: 'Todas' | DrinkCategory;
  onSelectDrink: (drinkId: string) => void;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

type AlcoholFilter = 'todas' | 'sem-alcool' | 'com-alcool';
type TimeFilter = 'todos' | 'rapidas';

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const CatalogScreen: React.FC<CatalogScreenProps> = ({
  recipes,
  selectedIngredientIds,
  initialCategory = 'Todas',
  onSelectDrink,
  searchInputRef,
}) => {
  const [category, setCategory] = useState<'Todas' | DrinkCategory>(initialCategory);
  const [alcoholFilter, setAlcoholFilter] = useState<AlcoholFilter>('todas');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('todos');
  const [query, setQuery] = useState('');
  const localRef = useRef<HTMLInputElement>(null);
  const inputRef = searchInputRef ?? localRef;

  const filteredRecipes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return recipes.filter((recipe) => {
      if (category !== 'Todas' && recipe.category !== category) return false;
      if (alcoholFilter === 'sem-alcool' && recipe.hasAlcohol) return false;
      if (alcoholFilter === 'com-alcool' && !recipe.hasAlcohol) return false;
      if (timeFilter === 'rapidas' && recipe.prepMinutes > 4) return false;
      if (q) {
        const nameHit = recipe.name.toLowerCase().includes(q);
        const subHit = recipe.subtitle.toLowerCase().includes(q);
        const ingHit = recipe.ingredients.some((ri) =>
          (getIngredientById(ri.ingredientId)?.name ?? '').toLowerCase().includes(q)
        );
        if (!nameHit && !subHit && !ingHit) return false;
      }
      return true;
    });
  }, [recipes, category, alcoholFilter, timeFilter, query]);

  const resetFilters = () => {
    setCategory('Todas');
    setAlcoholFilter('todas');
    setTimeFilter('todos');
    setQuery('');
  };

  return (
    <section
      aria-label="Catálogo de receitas"
      className="max-w-[1280px] mx-auto px-4 md:px-8 pt-6 pb-24 md:py-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-canvas/15">
        <div>
          <p className="text-[12px] font-mono text-lime">Índice editorial · exemplo</p>
          <h1 className="mt-1 font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold leading-[1.0] tracking-[-0.03em] text-canvas headline-balance">
            Catálogo de{' '}
            <em className="font-serif italic font-medium text-[1.12em] tracking-[-0.015em] text-lime">
              receitas
            </em>
          </h1>
        </div>

        <div className="relative w-full md:w-[275px]">
          <Search
            className="w-4 h-4 text-canvas/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.6}
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Procurar bebida ou ingrediente..."
            aria-label="Procurar receita"
            className="w-full min-h-[46px] pl-10 pr-9 rounded-full border border-canvas/25 bg-black/25 text-[13.5px] text-canvas placeholder:text-canvas/50 focus:border-lime transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpar pesquisa"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] rounded-full flex items-center justify-center text-canvas/70 hover:text-canvas cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 py-4 border-b border-canvas/15">
        <div
          role="tablist"
          aria-label="Filtrar por tipo de bebida"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar"
        >
          {DRINK_CATEGORIES.map((cat) => {
            const isActive = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setCategory(cat)}
                className={`min-h-[44px] px-5 rounded-full text-[13px] whitespace-nowrap shrink-0 border cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'border-lime bg-lime font-semibold text-olive'
                    : 'border-canvas/20 bg-black/20 text-canvas/80 hover:border-canvas/50 hover:text-canvas'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'todas', label: 'Todas' },
              { id: 'sem-alcool', label: 'Sem álcool' },
              { id: 'com-alcool', label: 'Com álcool' },
            ] as { id: AlcoholFilter; label: string }[]
          ).map((opt) => {
            const isActive = alcoholFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setAlcoholFilter(opt.id)}
                className={`min-h-[44px] px-4 rounded-full text-[12.5px] whitespace-nowrap shrink-0 border cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? opt.id === 'com-alcool'
                      ? 'border-blush bg-blush font-semibold text-olive'
                      : 'border-canvas bg-canvas text-olive font-semibold'
                    : 'border-canvas/20 bg-black/20 text-canvas/80 hover:border-canvas/50'
                }`}
              >
                {opt.label}
              </button>
            );
          })}

          <button
            type="button"
            aria-pressed={timeFilter === 'rapidas'}
            onClick={() => setTimeFilter(timeFilter === 'rapidas' ? 'todos' : 'rapidas')}
            className={`min-h-[44px] px-4 rounded-full text-[12.5px] whitespace-nowrap shrink-0 border cursor-pointer transition-colors duration-150 ${
              timeFilter === 'rapidas'
                ? 'border-lime bg-lime font-semibold text-olive'
                : 'border-canvas/20 bg-black/20 text-canvas/80 hover:border-canvas/50'
            }`}
          >
            Até 4 min
          </button>
        </div>
      </div>

      {/* Empty Filter Results */}
      {filteredRecipes.length === 0 ? (
        <div className="mt-8 rounded-[32px] border border-canvas/20 bg-black/25 p-8 md:p-14 max-w-2xl">
          <p className="font-mono text-[12px] text-lime">Sem resultados</p>
          <h2 className="mt-1 font-display text-[26px] font-medium text-canvas">
            Nenhuma receita corresponde aos filtros ativos.
          </h2>
          <p className="mt-2 text-[14.5px] text-canvas/80">
            Altera a categoria, o filtro de álcool ou o termo de pesquisa para veres todas as
            bebidas.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 min-h-[46px] px-6 rounded-full bg-lime text-olive text-[13.5px] font-semibold cursor-pointer hover:bg-blush transition-colors"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <>
          <p className="mt-5 text-[12.5px] font-mono text-lime tabular-nums">
            {filteredRecipes.length} {filteredRecipes.length === 1 ? 'receita' : 'receitas'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-4">
            {filteredRecipes.map((recipe, idx) => {
              const haveCount = recipe.ingredients.filter((ri) =>
                selectedIngredientIds.includes(ri.ingredientId)
              ).length;

              return (
                <motion.article
                  key={recipe.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.34,
                    delay: Math.min(idx * 0.035, 0.24),
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -4 }}
                  className="group rounded-[28px] border border-canvas/15 bg-black/25 hover:border-lime transition-colors duration-200 p-2.5 flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => onSelectDrink(recipe.id)}
                    className="text-left w-full h-full flex flex-col cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full p-2 md:p-4 flex items-center justify-center">
                      <MediaFrame
                        media={recipe.media}
                        surface="transparent"
                        className="w-full h-full"
                        imgClassName="group-hover:scale-[1.05]"
                      />
                    </div>

                    <div className="p-3.5 flex flex-col justify-between flex-1">
                      <div>
                        <p className="text-[12px] text-canvas/70">
                          {recipe.category} ·{' '}
                          <span className="font-mono tabular-nums">{recipe.prepMinutes} min</span> ·{' '}
                          <span
                            className={
                              recipe.hasAlcohol
                                ? 'font-semibold text-blush'
                                : ''
                            }
                          >
                            {recipe.alcoholLabel}
                          </span>
                        </p>
                        <h2 className="mt-2 font-display text-[23px] font-medium text-canvas leading-[1.1] tracking-[-0.02em] headline-balance">
                          {recipe.name}
                        </h2>
                        <p className="mt-1.5 text-[13.5px] text-canvas/75 leading-relaxed line-clamp-2">
                          {recipe.subtitle}
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-canvas/15 flex items-center justify-between text-[12.5px]">
                        <span className="font-mono text-lime tabular-nums">
                          {selectedIngredientIds.length > 0
                            ? `tens ${haveCount} de ${recipe.ingredients.length}`
                            : `${recipe.ingredients.length} ingredientes`}
                        </span>
                        <span className="w-8 h-8 rounded-full border border-canvas/25 flex items-center justify-center text-canvas group-hover:bg-lime group-hover:text-olive group-hover:border-lime transition-colors">
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
};

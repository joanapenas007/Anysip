import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Search, X } from 'lucide-react';
import { INGREDIENT_CATEGORIES } from '../../data/drinksData';
import { Ingredient, IngredientCategory, ScreenId } from '../../types/anysip';
import { MediaFrame } from '../MediaFrame';

interface SelectorScreenProps {
  ingredients: Ingredient[];
  selectedIds: string[];
  onToggleIngredient: (id: string) => void;
  onClearSelection: () => void;
  onNavigate: (screen: ScreenId) => void;
  matchCount: number;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SelectorScreen: React.FC<SelectorScreenProps> = ({
  ingredients,
  selectedIds,
  onToggleIngredient,
  onClearSelection,
  onNavigate,
  matchCount,
  searchInputRef,
}) => {
  const [activeCategory, setActiveCategory] = useState<'Todos' | IngredientCategory>('Todos');
  const [query, setQuery] = useState('');
  const localInputRef = useRef<HTMLInputElement>(null);
  const inputRef = searchInputRef ?? localInputRef;

  const filteredIngredients = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ingredients.filter((item) => {
      const catMatch = activeCategory === 'Todos' || item.category === activeCategory;
      const textMatch = !q || item.name.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [ingredients, activeCategory, query]);

  const handleCategoryKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = INGREDIENT_CATEGORIES[(idx + 1) % INGREDIENT_CATEGORIES.length];
      setActiveCategory(next);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev =
        INGREDIENT_CATEGORIES[
          (idx - 1 + INGREDIENT_CATEGORIES.length) % INGREDIENT_CATEGORIES.length
        ];
      setActiveCategory(prev);
    }
  };

  return (
    <section
      aria-label="Seletor de ingredientes"
      className="max-w-[1280px] mx-auto px-4 md:px-8 pt-6 pb-24 md:py-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-canvas/15">
        <div>
          <p className="text-[12px] font-mono text-lime">Despensa e frigorífico</p>
          <h1 className="mt-1 font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold leading-[1.0] tracking-[-0.03em] text-canvas headline-balance">
            O que tens{' '}
            <em className="font-serif italic font-medium text-[1.12em] tracking-[-0.015em] text-lime">
              em casa
            </em>
            ?
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 md:w-[260px]">
            <Search
              className="w-4 h-4 text-canvas/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.6}
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Procurar ingrediente..."
              aria-label="Procurar ingrediente"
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

          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={onClearSelection}
              className="min-h-[46px] px-5 rounded-full border border-canvas/25 text-[13px] font-medium text-canvas hover:border-blush hover:bg-blush hover:text-olive transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Limpar ({selectedIds.length})
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Categorias de ingredientes"
        className="flex items-center gap-2 overflow-x-auto py-4 border-b border-canvas/15 no-scrollbar"
      >
        {INGREDIENT_CATEGORIES.map((category, idx) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              onKeyDown={(e) => handleCategoryKeyDown(e, idx)}
              className={`min-h-[44px] px-5 rounded-full text-[13px] whitespace-nowrap shrink-0 border cursor-pointer transition-all duration-150 ${
                isActive
                  ? 'border-lime bg-lime font-semibold text-olive'
                  : 'border-canvas/20 bg-black/20 text-canvas/80 hover:text-canvas hover:border-canvas/50'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Photo Tile Mosaic (100% real photography) */}
      {filteredIngredients.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-[28px] border border-canvas/20 bg-black/20 mt-6">
          <p className="font-display text-[24px] font-medium text-canvas">
            Nenhum ingrediente corresponde a «{query}».
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('Todos');
            }}
            className="mt-5 min-h-[46px] px-6 rounded-full bg-lime text-[13.5px] font-semibold text-olive hover:bg-blush cursor-pointer transition-colors"
          >
            Mostrar todos os ingredientes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 md:gap-4 mt-6">
          {filteredIngredients.map((item, idx) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <motion.button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onToggleIngredient(item.id)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.025, 0.25),
                  ease: EASE_EDITORIAL,
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                className={`group relative flex flex-col text-left rounded-[24px] p-2 border cursor-pointer transition-colors duration-150 ${
                  isSelected
                    ? 'border-lime bg-lime text-olive'
                    : 'border-canvas/15 bg-black/25 hover:border-lime/70 text-canvas'
                }`}
              >
                <div className="relative aspect-square w-full flex items-center justify-center p-2">
                  <MediaFrame
                    media={item.media}
                    surface="transparent"
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute top-1 right-1 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-150 ${
                      isSelected
                        ? 'bg-olive border-olive text-lime scale-105'
                        : 'bg-olive/80 border-canvas/40 text-transparent group-hover:border-lime'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                  </span>
                </div>

                <div className="px-2 pt-2.5 pb-1.5 flex flex-col justify-between flex-1">
                  <span className="text-[14px] font-semibold leading-snug">{item.name}</span>
                  <span
                    className={`mt-1 text-[11px] truncate ${
                      isSelected ? 'text-olive/80' : 'text-canvas/65'
                    }`}
                  >
                    {item.category}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Rounded "Ver bebidas" Bar */}
      <div className="mt-8 rounded-[28px] md:rounded-full border border-lime/50 bg-black/35 p-4 md:pl-7 md:pr-3 md:py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-[15px] font-medium text-canvas tabular-nums">
            {selectedIds.length === 0
              ? 'Ainda sem ingredientes selecionados'
              : `${selectedIds.length} ${
                  selectedIds.length === 1 ? 'ingrediente escolhido' : 'ingredientes escolhidos'
                } · ${matchCount} ${matchCount === 1 ? 'bebida compatível' : 'bebidas compatíveis'}`}
          </p>
          <p className="text-[12.5px] text-canvas/70 mt-0.5">
            {selectedIds.length === 0
              ? 'Toca nos mosaicos acima ou navega com Tab e Enter.'
              : 'Ordenamos primeiro as bebidas em que tens mais ingredientes.'}
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onNavigate('resultados')}
          className="w-full sm:w-auto min-h-[48px] px-7 rounded-full bg-lime text-olive text-[14px] font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer hover:bg-blush transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <span>
            {selectedIds.length > 0 ? `Ver bebidas (${matchCount})` : 'Ver bebidas'}
          </span>
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </motion.button>
      </div>
    </section>
  );
};

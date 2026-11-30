import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { DrinkCategory, Ingredient, ScreenId } from '../../types/anysip';
import { AnysipLogo } from '../BrandMark';

interface HomeScreenProps {
  featuredIngredients: Ingredient[];
  selectedIds: string[];
  onToggleIngredient: (id: string) => void;
  onNavigate: (screen: ScreenId) => void;
  onQuickCategory: (category: DrinkCategory) => void;
  matchCount: number;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface CategoryTile {
  category: DrinkCategory;
  count: number;
  note: string;
  accent: 'lime' | 'blush' | 'canvas';
}

const CATEGORY_TILES: CategoryTile[] = [
  { category: 'Smoothies', count: 2, note: 'fruta & aveia', accent: 'blush' },
  { category: 'Matcha', count: 2, note: 'chá & creme', accent: 'lime' },
  { category: 'Cafés', count: 2, note: 'espresso & gelo', accent: 'canvas' },
  { category: 'Cocktails', count: 2, note: 'botânicos & tónica', accent: 'blush' },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  featuredIngredients,
  selectedIds,
  onToggleIngredient,
  onNavigate,
  onQuickCategory,
  matchCount,
}) => {
  const [hoveredCategory, setHoveredCategory] = useState<DrinkCategory | null>(null);

  return (
    <section
      aria-label="Início anysip"
      className="max-w-[1280px] mx-auto px-4 md:px-8 pt-2.5 pb-[68px] md:py-8 min-h-[calc(100svh-52px)] md:min-h-[calc(100svh-68px)] flex flex-col justify-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-6 items-stretch my-auto">
        {/* Left Main Editorial Panel — Zero Images */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="lg:col-span-7 flex flex-col justify-between rounded-[28px] md:rounded-[36px] border border-canvas/15 bg-black/25 p-4 md:p-10"
        >
          <div>
            <div className="flex items-center justify-between gap-3 pb-2.5 md:pb-5 border-b border-canvas/15">
              <AnysipLogo size="md" variant="canvas" className="md:hidden" />
              <AnysipLogo size="lg" variant="canvas" className="hidden md:inline-flex" />
              <span className="font-serif italic text-[12px] md:text-[14px] text-lime tracking-wide truncate">
                smoothies · matcha · cafés · cocktails
              </span>
            </div>

            <h1 className="mt-3.5 md:mt-7 font-display text-[clamp(1.85rem,4.5vw,4rem)] font-bold leading-[0.96] tracking-[-0.035em] text-canvas headline-balance">
              O que tens{' '}
              <em className="font-serif italic font-medium text-[1.12em] tracking-[-0.015em] text-lime">
                em casa
              </em>{' '}
              já faz uma bebida.
            </h1>

            <p className="mt-2 md:mt-4 text-[13px] md:text-[15.5px] leading-snug md:leading-relaxed text-canvas/80 max-w-[46ch]">
              Escolhe ingredientes da tua cozinha e descobre combinações imediatas em ml e g.
            </p>
          </div>

          {/* Pure Typographic Quick-Select Pills (No Images on Screen 1) */}
          <div className="mt-3.5 md:mt-7 pt-3 md:pt-6 border-t border-canvas/15">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-[11.5px] md:text-[12px] font-medium text-canvas/80">
                Toca nos ingredientes que já tens
              </span>
              <span className="font-mono text-[11.5px] md:text-[12px] tabular-nums text-lime">
                {selectedIds.length} em casa
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:gap-2.5">
              {featuredIngredients.slice(0, 6).map((item, idx) => {
                const isSelected = selectedIds.includes(item.id);
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onToggleIngredient(item.id)}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.38,
                      delay: 0.04 * idx,
                      ease: EASE_EDITORIAL,
                    }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className={`group flex items-center justify-between gap-2 px-3.5 md:px-4 min-h-[44px] md:min-h-[48px] rounded-full border text-left cursor-pointer transition-colors duration-150 ${
                      isSelected
                        ? 'border-lime bg-lime text-olive font-semibold'
                        : 'border-canvas/20 bg-black/20 hover:border-lime/75 text-canvas'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                          isSelected ? 'bg-olive' : 'bg-lime/70 group-hover:bg-blush'
                        }`}
                      />
                      <span className="text-[12px] md:text-[13px] font-medium leading-tight truncate">
                        {item.name}
                      </span>
                    </span>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-olive shrink-0" strokeWidth={2.4} />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Rounded Pill CTAs */}
            <div className="mt-3.5 md:mt-6 flex items-center gap-2">
              {selectedIds.length > 0 ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onNavigate('resultados')}
                  className="min-h-[44px] md:min-h-[46px] px-5 md:px-6 rounded-full bg-lime text-olive text-[13px] md:text-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer hover:bg-blush transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Ver bebidas ({matchCount})</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onNavigate('seletor')}
                  className="min-h-[44px] md:min-h-[46px] px-5 md:px-6 rounded-full bg-lime text-olive text-[13px] md:text-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer hover:bg-blush transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Abrir seletor</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </motion.button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('seletor')}
                className="min-h-[44px] md:min-h-[46px] px-4 md:px-5 rounded-full border border-canvas/30 text-canvas text-[12.5px] md:text-[13px] font-medium hover:border-blush hover:bg-blush hover:text-olive active:scale-[0.97] transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                Todos (17)
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right Panel: Interactive Typographic & Botanical Flavor Matrix (Zero Images) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
          className="lg:col-span-5 flex flex-col justify-between rounded-[28px] md:rounded-[36px] border border-canvas/15 bg-black/25 p-4 md:p-6 gap-3"
        >
          {/* Editorial Botanical Contour & Live Match Dial */}
          <div className="relative overflow-hidden rounded-[22px] md:rounded-[26px] border border-canvas/15 bg-olive/70 p-4 md:p-6 flex flex-col justify-between min-h-[138px] md:min-h-[225px]">
            {/* Minimalist Line-Art Botanical Arcs SVG (Zero Bitmap Images) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 220"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
            >
              <motion.circle
                cx="315"
                cy="110"
                r="74"
                fill="none"
                stroke="#acc653"
                strokeWidth="1"
                strokeOpacity="0.45"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="315"
                cy="110"
                r="48"
                fill="none"
                stroke="#eda6bf"
                strokeWidth="1"
                strokeOpacity="0.5"
                animate={{ scale: [1.04, 0.96, 1.04] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              />
              <path
                d="M-10 175 C 95 110, 185 205, 290 120 C 335 84, 375 95, 415 70"
                fill="none"
                stroke="#faf3ec"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
            </svg>

            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-canvas/75">
              <span>despensa · leitura direta</span>
              <span className="text-lime tabular-nums">17 ingredientes</span>
            </div>

            <div className="relative z-10 my-2 md:my-4">
              <div className="font-display text-[clamp(2rem,4vw,3.35rem)] font-bold leading-none tracking-[-0.04em] text-canvas tabular-nums">
                {selectedIds.length > 0 ? (
                  <>
                    {matchCount}{' '}
                    <em className="font-serif italic font-medium text-[0.7em] text-lime tracking-normal">
                      {matchCount === 1 ? 'bebida possível' : 'bebidas possíveis'}
                    </em>
                  </>
                ) : (
                  <>
                    08{' '}
                    <em className="font-serif italic font-medium text-[0.72em] text-blush tracking-normal">
                      receitas base
                    </em>
                  </>
                )}
              </div>
              <p className="mt-1.5 text-[12px] md:text-[13px] text-canvas/75 max-w-[34ch]">
                {hoveredCategory
                  ? `Explorar receitas de ${hoveredCategory} no catálogo completo.`
                  : selectedIds.length > 0
                    ? 'Já podes comparar ingredientes em falta ou abrir receitas.'
                    : 'Marca ingredientes ao lado ou escolhe uma família abaixo.'}
              </p>
            </div>
          </div>

          {/* 4 Tactile Rounded Category Cards (Smooth Hover & Tap) */}
          <div className="grid grid-cols-2 gap-2 md:gap-2.5 flex-1">
            {CATEGORY_TILES.map((tile) => {
              const dotClass =
                tile.accent === 'lime'
                  ? 'bg-lime'
                  : tile.accent === 'blush'
                    ? 'bg-blush'
                    : 'bg-canvas';
              return (
                <motion.button
                  key={tile.category}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onMouseEnter={() => setHoveredCategory(tile.category)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  onClick={() => onQuickCategory(tile.category)}
                  className="group min-h-[68px] md:min-h-[96px] p-3.5 md:p-4 rounded-[22px] md:rounded-[26px] border border-canvas/15 bg-black/25 hover:bg-lime hover:border-lime hover:text-olive text-left flex flex-col justify-between transition-colors duration-200 cursor-pointer"
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      aria-hidden="true"
                      className={`w-2.5 h-2.5 rounded-full ${dotClass} group-hover:bg-olive transition-colors`}
                    />
                    <span className="font-mono text-[10.5px] opacity-65 tabular-nums">
                      0{tile.count}
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-[14.5px] md:text-[17px] font-bold tracking-tight leading-tight">
                      {tile.category}
                    </div>
                    <div className="font-serif italic text-[12px] md:text-[13.5px] opacity-80 leading-tight mt-0.5">
                      {tile.note}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

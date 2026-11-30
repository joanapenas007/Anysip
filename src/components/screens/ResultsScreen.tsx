import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, RotateCcw, X } from 'lucide-react';
import { getIngredientById } from '../../data/drinksData';
import { DrinkRecipe, ResultViewState, ScreenId } from '../../types/anysip';
import { MotifVector } from '../BrandMark';
import { MediaFrame } from '../MediaFrame';

export interface ScoredDrink {
  recipe: DrinkRecipe;
  haveCount: number;
  totalCount: number;
  missingNames: string[];
  ratio: number;
}

interface ResultsScreenProps {
  selectedIds: string[];
  scoredDrinks: ScoredDrink[];
  viewState: ResultViewState;
  onSetViewState: (state: ResultViewState) => void;
  onToggleIngredient: (id: string) => void;
  onClearSelection: () => void;
  onLoadSampleSelection: () => void;
  onSelectDrink: (drinkId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  selectedIds,
  scoredDrinks,
  viewState,
  onSetViewState,
  onToggleIngredient,
  onClearSelection,
  onLoadSampleSelection,
  onSelectDrink,
  onNavigate,
}) => {
  const effectiveState: Exclude<ResultViewState, 'auto'> =
    viewState !== 'auto'
      ? viewState
      : selectedIds.length === 0
        ? 'vazio'
        : scoredDrinks.length === 0
          ? 'sem-resultados'
          : 'sucesso';

  const displayDrinks =
    effectiveState === 'sucesso' && scoredDrinks.length === 0 ? [] : scoredDrinks;

  return (
    <section
      aria-label="Resultados de bebidas"
      className="max-w-[1280px] mx-auto px-4 md:px-8 pt-6 pb-24 md:py-10"
    >
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-canvas/15">
        <div>
          <p className="text-[12px] font-mono text-lime">Combinações encontradas</p>
          <h1 className="mt-1 font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold leading-[1.0] tracking-[-0.03em] text-canvas headline-balance">
            {effectiveState === 'sucesso' ? (
              <>
                Bebidas para o que{' '}
                <em className="font-serif italic font-medium text-[1.12em] tracking-[-0.015em] text-lime">
                  tens agora
                </em>
              </>
            ) : effectiveState === 'vazio' ? (
              'Sem ingredientes selecionados'
            ) : effectiveState === 'sem-resultados' ? (
              'Nenhuma bebida encontrada'
            ) : (
              'Erro ao carregar sugestões'
            )}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('seletor')}
            className="min-h-[44px] px-5 rounded-full border border-canvas/30 text-[13px] font-medium text-canvas hover:border-lime hover:bg-lime hover:text-olive transition-colors cursor-pointer whitespace-nowrap"
          >
            Editar ingredientes
          </button>
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={onClearSelection}
              className="min-h-[44px] px-5 rounded-full border border-canvas/20 text-[13px] text-canvas/80 hover:border-blush hover:bg-blush hover:text-olive transition-colors cursor-pointer whitespace-nowrap"
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      {/* Selected Ingredients Strip */}
      {selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 py-4 border-b border-canvas/15">
          <span className="text-[12.5px] text-canvas/70 mr-1">Em casa:</span>
          {selectedIds.map((id) => {
            const ing = getIngredientById(id);
            if (!ing) return null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onToggleIngredient(id)}
                aria-label={`Remover ${ing.name}`}
                className="min-h-[38px] px-3.5 py-1 rounded-full border border-lime/50 bg-lime/20 text-[12.5px] font-medium text-canvas inline-flex items-center gap-1.5 hover:bg-blush hover:text-olive hover:border-blush transition-colors cursor-pointer"
              >
                <span>{ing.name}</span>
                <X className="w-3.5 h-3.5" strokeWidth={1.85} />
              </button>
            );
          })}
        </div>
      )}

      {/* State 1: VAZIO */}
      {effectiveState === 'vazio' && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
          className="mt-8 rounded-[32px] border border-canvas/20 bg-black/25 p-8 md:p-14 flex flex-col items-start max-w-2xl"
        >
          <div className="p-3 rounded-2xl bg-canvas mb-5">
            <MotifVector motif="glass-tall" className="w-10 h-10" />
          </div>
          <p className="text-[12px] font-mono text-lime">Estado vazio</p>
          <h2 className="mt-1 font-display text-[28px] font-medium text-canvas headline-balance">
            Ainda não escolheste ingredientes.
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-canvas/80">
            Marca pelo menos um ingrediente do teu frigorífico ou despensa para calcularmos quantos
            ingredientes já tens em cada bebida.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onSetViewState('auto');
                onNavigate('seletor');
              }}
              className="min-h-[46px] px-6 rounded-full bg-lime text-olive text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer hover:bg-blush transition-colors"
            >
              <span>Ir para o seletor</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                onSetViewState('auto');
                onLoadSampleSelection();
              }}
              className="min-h-[46px] px-6 rounded-full border border-canvas/35 text-canvas text-[13.5px] font-medium hover:bg-canvas hover:text-olive cursor-pointer transition-colors"
            >
              Carregar seleção exemplo
            </button>
          </div>
        </motion.div>
      )}

      {/* State 2: SEM RESULTADOS */}
      {effectiveState === 'sem-resultados' && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
          className="mt-8 rounded-[32px] border border-canvas/20 bg-black/25 p-8 md:p-14 flex flex-col items-start max-w-2xl"
        >
          <div className="p-3 rounded-2xl bg-canvas mb-5">
            <MotifVector motif="glass-coupe" className="w-10 h-10" />
          </div>
          <p className="text-[12px] font-mono text-lime">Sem resultados</p>
          <h2 className="mt-1 font-display text-[28px] font-medium text-canvas headline-balance">
            Nenhuma receita combina com estes ingredientes.
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-canvas/80">
            Experimenta acrescentar uma base líquida (bebida de aveia ou água tónica) ou explora
            todas as receitas disponíveis no catálogo.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onSetViewState('auto');
                onNavigate('seletor');
              }}
              className="min-h-[46px] px-6 rounded-full bg-lime text-olive text-[13.5px] font-semibold cursor-pointer hover:bg-blush transition-colors"
            >
              Ajustar ingredientes
            </button>
            <button
              type="button"
              onClick={() => {
                onSetViewState('auto');
                onNavigate('receitas');
              }}
              className="min-h-[46px] px-6 rounded-full border border-canvas/35 text-canvas text-[13.5px] font-medium hover:bg-canvas hover:text-olive cursor-pointer transition-colors"
            >
              Explorar catálogo completo
            </button>
          </div>
        </motion.div>
      )}

      {/* State 3: ERRO */}
      {effectiveState === 'erro' && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
          role="alert"
          className="mt-8 rounded-[32px] border border-blush bg-blush text-olive p-8 md:p-14 flex flex-col items-start max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[12px] font-medium">
            <AlertCircle className="w-4 h-4" strokeWidth={2} />
            <span>Estado de erro</span>
          </div>
          <h2 className="mt-2 font-display text-[28px] font-medium headline-balance">
            Não foi possível calcular as combinações.
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-olive/90">
            Ocorreu uma falha temporária ao cruzar os teus ingredientes com o índice de bebidas.
            Os teus ingredientes continuam guardados nesta sessão.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onSetViewState('auto')}
              className="min-h-[46px] px-6 rounded-full bg-olive text-canvas text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer hover:bg-lime hover:text-olive transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tentar novamente</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onSetViewState('auto');
                onNavigate('receitas');
              }}
              className="min-h-[46px] px-6 rounded-full border border-olive text-olive text-[13.5px] font-medium hover:bg-canvas cursor-pointer transition-colors"
            >
              Abrir catálogo direto
            </button>
          </div>
        </motion.div>
      )}

      {/* State 4: SUCESSO */}
      {effectiveState === 'sucesso' && (
        <div className="mt-6">
          <p className="text-[14px] text-canvas/80 mb-5">
            <span className="font-semibold text-lime tabular-nums">
              {displayDrinks.length}{' '}
              {displayDrinks.length === 1
                ? 'bebida pronta ou próxima'
                : 'bebidas prontas ou próximas'}
            </span>{' '}
            — ordenadas pelos ingredientes que já tens.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {displayDrinks.map((entry, idx) => {
              const { recipe, haveCount, totalCount, missingNames, ratio } = entry;
              const isLead = idx === 0 && displayDrinks.length > 1;
              const matchLabel = `tens ${haveCount} de ${totalCount}`;

              return (
                <motion.article
                  key={recipe.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.38,
                    delay: Math.min(idx * 0.05, 0.28),
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -4 }}
                  className={`group rounded-[28px] border border-canvas/15 bg-black/25 hover:border-lime transition-colors duration-200 p-2.5 flex flex-col ${
                    isLead ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectDrink(recipe.id)}
                    className={`text-left cursor-pointer w-full h-full flex flex-col ${
                      isLead ? 'md:grid md:grid-cols-12 md:gap-4' : ''
                    }`}
                  >
                    <div
                      className={`p-2 md:p-4 flex items-center justify-center ${
                        isLead
                          ? 'md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[290px]'
                          : 'aspect-[4/3] w-full'
                      }`}
                    >
                      <MediaFrame
                        media={recipe.media}
                        surface="transparent"
                        className="w-full h-full"
                        imgClassName="group-hover:scale-[1.05]"
                      />
                    </div>

                    <div
                      className={`p-3.5 md:p-4 flex flex-col justify-between flex-1 ${
                        isLead ? 'md:col-span-6 md:p-5' : ''
                      }`}
                    >
                      <div>
                        <p className="text-[12px] text-canvas/70">
                          {recipe.category} · {recipe.prepMinutes} min · {recipe.alcoholLabel}
                        </p>

                        <h2
                          className={`mt-2 font-display font-medium text-canvas leading-[1.05] tracking-[-0.025em] headline-balance ${
                            isLead ? 'text-[28px] md:text-[34px]' : 'text-[23px]'
                          }`}
                        >
                          {recipe.name}
                        </h2>

                        {isLead && (
                          <p className="mt-2.5 text-[14.5px] text-canvas/80 leading-relaxed">
                            {recipe.subtitle}
                          </p>
                        )}
                      </div>

                      <div className="mt-5 pt-4 border-t border-canvas/15">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-mono text-[14.5px] font-medium tabular-nums text-lime">
                            {matchLabel}
                          </span>
                          <span className="text-[12px] text-canvas/75 truncate">
                            {missingNames.length === 0
                              ? 'tens tudo em casa'
                              : `falta: ${missingNames.join(', ')}`}
                          </span>
                        </div>

                        <div className="mt-2.5 h-[5px] rounded-full w-full bg-canvas/15 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              ratio === 1 ? 'bg-blush' : 'bg-lime'
                            }`}
                            style={{ width: `${Math.round(ratio * 100)}%` }}
                          />
                        </div>

                        <div className="mt-3.5 flex items-center justify-between text-[13px] font-medium text-canvas">
                          <span className="group-hover:text-lime transition-colors">
                            Ver preparação e diagrama
                          </span>
                          <span className="w-8 h-8 rounded-full border border-canvas/25 flex items-center justify-center group-hover:bg-lime group-hover:text-olive group-hover:border-lime transition-colors">
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

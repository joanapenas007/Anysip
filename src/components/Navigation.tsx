import React from 'react';
import { Home, Grid, Sparkles, BookOpen, Info } from 'lucide-react';
import { ScreenId } from '../types/anysip';
import { AnysipLogo } from './BrandMark';

interface NavigationProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  selectedCount: number;
  matchCount: number;
  onBackFromDetail?: () => void;
}

const NAV_ITEMS: { id: Exclude<ScreenId, 'detalhe'>; label: string }[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'seletor', label: 'Seletor' },
  { id: 'resultados', label: 'Resultados' },
  { id: 'receitas', label: 'Receitas' },
  { id: 'sobre', label: 'Sobre' },
];

export const TopNav: React.FC<NavigationProps> = ({
  currentScreen,
  onNavigate,
  selectedCount,
  matchCount,
  onBackFromDetail,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-olive/95 backdrop-blur-md border-b border-canvas/15">
      {/* Desktop 3-Zone Top Bar (1440px baseline) */}
      <div className="hidden md:flex items-center justify-between gap-8 max-w-[1280px] mx-auto px-8 h-[68px]">
        {/* Zone 1: Single wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="whitespace-nowrap shrink-0 min-h-[44px] flex items-center cursor-pointer"
          aria-label="anysip — ir para o início"
        >
          <AnysipLogo size="md" variant="canvas" />
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Navegação principal" className="flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentScreen === item.id ||
              (currentScreen === 'detalhe' && item.id === 'receitas');
            const suffix =
              item.id === 'resultados' && selectedCount > 0 ? ` (${matchCount})` : '';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative min-h-[44px] px-1 text-[14px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'font-semibold text-lime'
                    : 'font-normal text-canvas/75 hover:text-canvas'
                }`}
              >
                {item.label}
                {suffix && (
                  <span className="font-mono text-[12px] tabular-nums ml-1 text-lime">
                    {suffix}
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 left-1 right-1 h-[2px] rounded-full bg-lime"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          {currentScreen === 'seletor' ? (
            <button
              type="button"
              onClick={() => onNavigate('resultados')}
              className="min-h-[44px] px-6 rounded-full bg-lime text-olive text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-blush active:scale-[0.97] transition-all duration-150"
            >
              {selectedCount > 0 ? `Ver bebidas (${matchCount})` : 'Ver bebidas'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('seletor')}
              className="min-h-[44px] px-6 rounded-full border border-canvas/35 text-canvas text-[13.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer hover:bg-lime hover:text-olive hover:border-lime active:scale-[0.97] transition-all duration-150"
            >
              {selectedCount > 0 ? `Ingredientes (${selectedCount})` : 'Escolher ingredientes'}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Compact Header (52px <= 6.2% of 844px) */}
      <div className="flex md:hidden items-center justify-between px-4 h-[52px]">
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="min-h-[44px] min-w-[44px] flex items-center cursor-pointer"
          aria-label="anysip — início"
        >
          <AnysipLogo size="sm" variant="canvas" />
        </button>

        {currentScreen === 'detalhe' && onBackFromDetail ? (
          <button
            type="button"
            onClick={onBackFromDetail}
            className="min-h-[44px] px-4 rounded-full text-[13px] font-medium text-canvas border border-canvas/35 whitespace-nowrap shrink-0 cursor-pointer hover:bg-lime hover:text-olive"
          >
            Voltar
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate(currentScreen === 'seletor' ? 'resultados' : 'seletor')}
            className="min-h-[44px] px-4 rounded-full text-[12.5px] font-semibold text-olive bg-lime whitespace-nowrap shrink-0 cursor-pointer"
          >
            {currentScreen === 'seletor'
              ? `Ver bebidas (${matchCount})`
              : selectedCount > 0
                ? `${selectedCount} em casa`
                : 'Seletor'}
          </button>
        )}
      </div>
    </header>
  );
};

export const MobileBottomNav: React.FC<{
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}> = ({ currentScreen, onNavigate }) => {
  const icons: Record<Exclude<ScreenId, 'detalhe'>, React.ReactNode> = {
    inicio: <Home className="w-[18px] h-[18px]" strokeWidth={1.65} />,
    seletor: <Grid className="w-[18px] h-[18px]" strokeWidth={1.65} />,
    resultados: <Sparkles className="w-[18px] h-[18px]" strokeWidth={1.65} />,
    receitas: <BookOpen className="w-[18px] h-[18px]" strokeWidth={1.65} />,
    sobre: <Info className="w-[18px] h-[18px]" strokeWidth={1.65} />,
  };

  return (
    <nav
      aria-label="Navegação móvel"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-olive/95 backdrop-blur-md border-t border-canvas/15 h-[60px] px-2"
    >
      <div className="grid grid-cols-5 h-full max-w-[430px] mx-auto items-center gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive =
            currentScreen === item.id ||
            (currentScreen === 'detalhe' && item.id === 'receitas');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center h-[46px] min-w-[44px] rounded-2xl cursor-pointer transition-colors duration-150 ${
                isActive
                  ? 'text-olive font-semibold bg-lime'
                  : 'text-canvas/70 hover:text-canvas'
              }`}
            >
              {icons[item.id]}
              <span className="text-[10px] leading-none mt-1 whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

import { useState } from 'react';
import { ArrowLeftRight, Check, Layout, Sparkles } from 'lucide-react';
import ColorWheel, { getReadableTextColor } from './ColorWheel';

const PREVIEW_MODES = [
  { id: 'saas', label: 'SaaS' },
  { id: 'ecommerce', label: 'Storefront' },
  { id: 'portfolio', label: 'Studio' },
];

export default function ColorThemeSelector({
  value,
  presets = [],
  onChange,
  projectName = '',
  websiteCategory = '',
}) {
  const primary = value?.primary || '#3B5BDB';
  const secondary = value?.secondary || '#EEF2FF';
  const paletteName = value?.name || 'Custom Palette';

  const [activeSlot, setActiveSlot] = useState('primary');
  const [previewMode, setPreviewMode] = useState(() => {
    if (websiteCategory === 'ecommerce') return 'ecommerce';
    if (websiteCategory === 'portfolio') return 'portfolio';
    return 'saas';
  });

  const activeHex = activeSlot === 'primary' ? primary : secondary;
  const primaryText = getReadableTextColor(primary);
  const secondaryText = getReadableTextColor(secondary);
  const brandLabel = projectName?.trim() || 'YourBrand';

  const updateColorSlot = (slot, nextHex) => {
    const normalized = nextHex.startsWith('#')
      ? nextHex.toUpperCase()
      : `#${nextHex.toUpperCase()}`;

    const nextPrimary = slot === 'primary' ? normalized : primary;
    const nextSecondary = slot === 'secondary' ? normalized : secondary;

    const matchedPreset = presets.find(
      (p) =>
        p.primary.toLowerCase() === nextPrimary.toLowerCase() &&
        p.secondary.toLowerCase() === nextSecondary.toLowerCase()
    );

    onChange({
      name: matchedPreset ? matchedPreset.name : 'Custom Palette',
      primary: nextPrimary,
      secondary: nextSecondary,
    });
  };

  const handleSelectPreset = (preset) => {
    onChange({
      name: preset.name,
      primary: preset.primary,
      secondary: preset.secondary,
    });
  };

  const handleSwapColors = () => {
    onChange({
      name: 'Custom Palette',
      primary: secondary,
      secondary: primary,
    });
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Column: Colour Studio (Primary & Secondary + Wheel + Curated Palettes) */}
      <div className="space-y-5 lg:col-span-5">
        {/* Primary / Secondary Switcher + Hex Inputs */}
        <div className="rounded-xl border border-[#E6E8EC] bg-[#FAFAF8] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#555B64]">
              Active Colour Slot
            </span>
            <button
              type="button"
              onClick={handleSwapColors}
              title="Swap primary and secondary colours"
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#D9DCE2] bg-white px-2.5 py-1 text-[11px] font-medium text-[#555B64] transition-colors hover:border-[#C5CAD3] hover:text-[#1C1E21]"
            >
              <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
              Swap
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {/* Primary Slot */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setActiveSlot('primary')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveSlot('primary');
                }
              }}
              className={`cursor-pointer rounded-lg border bg-white p-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                activeSlot === 'primary'
                  ? 'border-[#3B5BDB] ring-1 ring-[#3B5BDB]'
                  : 'border-[#E2E4E9] hover:border-[#C5CAD3]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E747E]">
                  Primary
                </span>
                {activeSlot === 'primary' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B5BDB]" />
                )}
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span
                  className="h-7 w-7 shrink-0 rounded-md border border-black/15"
                  style={{ backgroundColor: primary }}
                />
                <input
                  type="text"
                  aria-label="Primary hex colour"
                  value={primary}
                  maxLength={7}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlot('primary');
                  }}
                  onChange={(e) => updateColorSlot('primary', e.target.value)}
                  className="w-full min-w-0 rounded border border-[#E6E8EC] bg-[#FAFAF8] px-2 py-1 font-mono text-xs text-[#1C1E21] focus:border-[#3B5BDB] focus:outline-none"
                />
              </div>
            </div>

            {/* Secondary Slot */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setActiveSlot('secondary')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveSlot('secondary');
                }
              }}
              className={`cursor-pointer rounded-lg border bg-white p-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                activeSlot === 'secondary'
                  ? 'border-[#3B5BDB] ring-1 ring-[#3B5BDB]'
                  : 'border-[#E2E4E9] hover:border-[#C5CAD3]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E747E]">
                  Secondary
                </span>
                {activeSlot === 'secondary' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B5BDB]" />
                )}
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span
                  className="h-7 w-7 shrink-0 rounded-md border border-black/15"
                  style={{ backgroundColor: secondary }}
                />
                <input
                  type="text"
                  aria-label="Secondary hex colour"
                  value={secondary}
                  maxLength={7}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlot('secondary');
                  }}
                  onChange={(e) => updateColorSlot('secondary', e.target.value)}
                  className="w-full min-w-0 rounded border border-[#E6E8EC] bg-[#FAFAF8] px-2 py-1 font-mono text-xs text-[#1C1E21] focus:border-[#3B5BDB] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Interactive HSV Colour Wheel */}
          <div className="mt-4 rounded-lg border border-[#E6E8EC] bg-white p-4">
            <p className="mb-3 text-center text-xs font-medium text-[#555B64]">
              Editing{' '}
              <span className="font-semibold text-[#1C1E21]">
                {activeSlot === 'primary' ? 'Primary Colour' : 'Secondary Colour'}
              </span>
            </p>
            <ColorWheel
              hex={activeHex}
              onChange={(nextHex) => updateColorSlot(activeSlot, nextHex)}
            />
          </div>
        </div>

        {/* Curated Multi-Swatch Palettes */}
        <div>
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#555B64]">
              Curated Palettes
            </span>
            <span className="text-[11px] text-[#6E747E]">{paletteName}</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {presets.map((preset) => {
              const isSelected =
                preset.primary.toLowerCase() === primary.toLowerCase() &&
                preset.secondary.toLowerCase() === secondary.toLowerCase();

              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className={`group cursor-pointer overflow-hidden rounded-lg border bg-white text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                    isSelected
                      ? 'border-[#3B5BDB] ring-1 ring-[#3B5BDB]'
                      : 'border-[#E2E4E9] hover:border-[#C5CAD3]'
                  }`}
                >
                  {/* Dual Swatch Strip */}
                  <div className="flex h-9 w-full border-b border-[#F0F1F4]">
                    <div
                      className="flex-1"
                      style={{ backgroundColor: preset.primary }}
                      title={`Primary: ${preset.primary}`}
                    />
                    <div
                      className="flex-1"
                      style={{ backgroundColor: preset.secondary }}
                      title={`Secondary: ${preset.secondary}`}
                    />
                  </div>
                  <div className="flex items-center justify-between px-2.5 py-2">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[#1C1E21]">
                        {preset.name}
                      </p>
                      <p className="truncate font-mono text-[10px] text-[#6E747E]">
                        {preset.primary} / {preset.secondary}
                      </p>
                    </div>
                    {isSelected && (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#3B5BDB]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Column: Live Simultaneous Website Template Preview */}
      <div className="flex flex-col lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#555B64]">
            <Layout className="h-3.5 w-3.5 text-[#3B5BDB]" aria-hidden="true" />
            Live Template Preview
          </div>

          <div className="inline-flex rounded-lg border border-[#E2E4E9] bg-[#FAFAF8] p-0.5">
            {PREVIEW_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setPreviewMode(mode.id)}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  previewMode === mode.id
                    ? 'bg-white text-[#1C1E21] shadow-xs'
                    : 'text-[#6E747E] hover:text-[#1C1E21]'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Browser Mockup Frame */}
        <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-[#D9DCE2] bg-white shadow-[0_4px_16px_rgba(16,24,40,0.05)]">
          {/* Browser Chrome */}
          <div className="flex items-center justify-between border-b border-[#E6E8EC] bg-[#F6F7F9] px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D9DCE2]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D9DCE2]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D9DCE2]" />
            </div>
            <div className="rounded-md border border-[#E2E4E9] bg-white px-4 py-1 text-[11px] text-[#6E747E]">
              {brandLabel.toLowerCase().replace(/\s+/g, '')}.com
            </div>
            <span className="text-[10px] font-medium text-[#6E747E]">Live</span>
          </div>

          {/* Live Webpage Content */}
          <div className="flex flex-1 flex-col justify-between bg-[#FFFFFF]">
            {/* Mini Navbar */}
            <div className="flex items-center justify-between border-b border-[#EFEFF2] px-5 py-3">
              <div className="flex items-center gap-2">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold transition-colors duration-150"
                  style={{ backgroundColor: primary, color: primaryText }}
                >
                  {brandLabel.slice(0, 1).toUpperCase()}
                </span>
                <span className="text-xs font-semibold text-[#1C1E21]">
                  {brandLabel}
                </span>
              </div>

              <div className="hidden items-center gap-4 text-[11px] text-[#555B64] sm:flex">
                <span>{previewMode === 'ecommerce' ? 'Collection' : 'Overview'}</span>
                <span>{previewMode === 'portfolio' ? 'Work' : 'Features'}</span>
                <span>Contact</span>
              </div>

              <span
                className="rounded-md px-3 py-1 text-[11px] font-medium transition-colors duration-150"
                style={{ backgroundColor: primary, color: primaryText }}
              >
                {previewMode === 'ecommerce' ? 'Shop Now' : 'Get Started'}
              </span>
            </div>

            {/* Hero Preview Area (Tinted subtly by Secondary & accented by Primary) */}
            <div
              className="mx-4 mt-4 rounded-xl border p-5 transition-colors duration-150 sm:p-6"
              style={{
                backgroundColor: secondary,
                borderColor: `${primary}25`,
              }}
            >
              <span
                className="inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider transition-colors duration-150"
                style={{
                  backgroundColor: `${primary}1A`,
                  color: secondaryText === '#FFFFFF' ? '#FFFFFF' : primary,
                }}
              >
                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                {previewMode === 'ecommerce'
                  ? 'New Season Release'
                  : previewMode === 'portfolio'
                  ? 'Independent Design Studio'
                  : 'Built for Modern Teams'}
              </span>

              <h3
                className="mt-3 max-w-md text-lg font-semibold leading-snug transition-colors duration-150 sm:text-xl"
                style={{ color: secondaryText }}
              >
                {previewMode === 'ecommerce'
                  ? `Thoughtful everyday essentials crafted by ${brandLabel}.`
                  : previewMode === 'portfolio'
                  ? `${brandLabel} crafts digital products and brand systems.`
                  : `Streamline your workflow cleanly with ${brandLabel}.`}
              </h3>

              <p
                className="mt-2 max-w-md text-xs leading-relaxed opacity-80 transition-colors duration-150"
                style={{ color: secondaryText }}
              >
                Your primary and secondary colours update buttons, highlights, badges,
                and surface accents across the page simultaneously.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span
                  className="rounded-md px-3.5 py-1.5 text-xs font-medium shadow-xs transition-colors duration-150"
                  style={{ backgroundColor: primary, color: primaryText }}
                >
                  {previewMode === 'ecommerce' ? 'Browse Catalog' : 'Start Free Trial'}
                </span>
                <span
                  className="rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150"
                  style={{
                    borderColor: primary,
                    color: secondaryText === '#FFFFFF' ? '#FFFFFF' : primary,
                    backgroundColor: 'rgba(255,255,255,0.65)',
                  }}
                >
                  Learn More
                </span>
              </div>
            </div>

            {/* 3-Card Content Grid Preview */}
            <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3">
              {[
                {
                  title:
                    previewMode === 'ecommerce'
                      ? 'Minimal Jacket'
                      : previewMode === 'portfolio'
                      ? 'Brand Identity'
                      : 'Fast Setup',
                  meta:
                    previewMode === 'ecommerce'
                      ? '$128.00'
                      : previewMode === 'portfolio'
                      ? 'Case Study'
                      : 'Core Module',
                },
                {
                  title:
                    previewMode === 'ecommerce'
                      ? 'Everyday Tote'
                      : previewMode === 'portfolio'
                      ? 'Web Platform'
                      : 'Team Sync',
                  meta:
                    previewMode === 'ecommerce'
                      ? '$74.00'
                      : previewMode === 'portfolio'
                      ? 'Product Design'
                      : 'Real-time',
                },
                {
                  title:
                    previewMode === 'ecommerce'
                      ? 'Organic Knit'
                      : previewMode === 'portfolio'
                      ? 'Design System'
                      : 'Analytics',
                  meta:
                    previewMode === 'ecommerce'
                      ? '$96.00'
                      : previewMode === 'portfolio'
                      ? 'UI Kit'
                      : 'Insights',
                },
              ].map((card, idx) => (
                <div
                  key={card.title}
                  className="rounded-lg border border-[#E6E8EC] bg-white p-3"
                >
                  <div
                    className="mb-2.5 flex h-12 items-center justify-between rounded-md px-2.5 transition-colors duration-150"
                    style={{
                      backgroundColor: idx === 0 ? primary : secondary,
                    }}
                  >
                    <span
                      className="text-[10px] font-semibold"
                      style={{
                        color: idx === 0 ? primaryText : secondaryText,
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className="h-2 w-6 rounded-sm opacity-75"
                      style={{
                        backgroundColor: idx === 0 ? secondary : primary,
                      }}
                    />
                  </div>
                  <p className="text-xs font-semibold text-[#1C1E21]">{card.title}</p>
                  <p
                    className="mt-0.5 text-[11px] font-medium transition-colors duration-150"
                    style={{ color: primary }}
                  >
                    {card.meta}
                  </p>
                </div>
              ))}
            </div>

            {/* Mini Footer Strip */}
            <div className="flex items-center justify-between border-t border-[#EFEFF2] bg-[#FAFAF8] px-5 py-2.5 text-[10px] text-[#6E747E]">
              <span>&copy; 2026 {brandLabel}</span>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1">
                  <span
                    className="h-2.5 w-2.5 rounded-xs border border-black/15"
                    style={{ backgroundColor: primary }}
                  />
                  Primary {primary}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span
                    className="h-2.5 w-2.5 rounded-xs border border-black/15"
                    style={{ backgroundColor: secondary }}
                  />
                  Secondary {secondary}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


import { motion } from 'framer-motion';
import { Check, Eye } from 'lucide-react';

export default function TemplateCard({
  template,
  isSelected,
  isRecommended,
  onPreview,
  onSelect,
}) {
  return (
    <motion.article
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className={`flex flex-col overflow-hidden rounded-xl border bg-white transition-colors ${
        isSelected
          ? 'border-[#3B5BDB] ring-1 ring-[#3B5BDB] shadow-[0_4px_14px_rgba(59,91,219,0.08)]'
          : 'border-[#E6E8EC] shadow-[0_1px_3px_rgba(16,24,40,0.03)] hover:border-[#C9CED8]'
      }`}
    >
      {/* Preview Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E6E8EC] bg-[#F4F5F7]">
        <img
          src={template.previewImage}
          alt={`${template.name} homepage layout preview`}
          className="h-full w-full object-cover object-top"
        />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-md border border-[#E2E4E9] bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#1C1E21]">
            {template.styleTag}
          </span>
          {isRecommended && (
            <span className="rounded-md bg-[#3B5BDB] px-2.5 py-1 text-[11px] font-medium text-white">
              Best Match
            </span>
          )}
        </div>

        {isSelected && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md bg-[#3B5BDB] px-2.5 py-1 text-[11px] font-medium text-white">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Selected
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-[#1C1E21]">{template.name}</h3>
          <div className="flex items-center gap-1 pt-1" aria-label="Template colour palette">
            {template.palette?.map((hex) => (
              <span
                key={hex}
                className="h-3.5 w-3.5 rounded-sm border border-black/15"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#555B64]">
          {template.description}
        </p>

        {/* Card Actions */}
        <div className="mt-5 flex items-center gap-2.5 border-t border-[#F0F1F4] pt-4">
          <button
            type="button"
            onClick={() => onPreview(template)}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#D9DCE2] bg-white px-3.5 py-2 text-sm font-medium text-[#1C1E21] transition-colors hover:border-[#C5CAD3] hover:bg-[#FAFAF8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
          >
            <Eye className="h-4 w-4 text-[#555B64]" aria-hidden="true" />
            Preview
          </button>

          <button
            type="button"
            onClick={() => onSelect(template)}
            className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
              isSelected
                ? 'bg-[#EEF2FF] text-[#3B5BDB] hover:bg-[#E0E7FF]'
                : 'bg-[#3B5BDB] text-white hover:bg-[#324EC2]'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Selected
              </>
            ) : (
              'Select Design'
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}


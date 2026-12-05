import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Layers, X } from 'lucide-react';

export default function TemplatePreviewModal({
  template,
  isSelected,
  onClose,
  onSelect,
}) {
  useEffect(() => {
    if (!template) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [template, onClose]);

  return (
    <AnimatePresence>
      {template && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="template-preview-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1C1E21]/50"
          />

          {/* Modal container */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#E6E8EC] bg-white shadow-xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#E6E8EC] px-5 py-4 sm:px-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2
                    id="template-preview-title"
                    className="text-lg font-semibold text-[#1C1E21]"
                  >
                    {template.name}
                  </h2>
                  <span className="rounded-md bg-[#F4F5F7] px-2.5 py-0.5 text-xs font-medium text-[#555B64]">
                    {template.styleTag}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#6E747E]">
                  Best suited for: {template.recommendedFor}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close template preview"
                className="cursor-pointer rounded-lg p-2 text-[#555B64] transition-colors hover:bg-[#F4F5F7] hover:text-[#1C1E21] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto bg-[#FAFAF8] p-5 sm:p-6">
              <div className="overflow-hidden rounded-lg border border-[#E6E8EC] bg-white">
                <img
                  src={template.previewImage}
                  alt={`${template.name} full homepage layout preview`}
                  className="w-full object-contain"
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="md:col-span-2">
                  <h3 className="text-sm font-semibold text-[#1C1E21]">
                    Design Overview
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555B64]">
                    {template.description}
                  </p>

                  <h4 className="mt-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6E747E]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Included Homepage Sections
                  </h4>
                  <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {template.layoutSections?.map((section) => (
                      <li
                        key={section}
                        className="flex items-start gap-2 rounded-md border border-[#E6E8EC] bg-white px-3 py-2 text-xs font-medium text-[#1C1E21]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3B5BDB]"
                          aria-hidden="true"
                        />
                        {section}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-[#E6E8EC] bg-white p-4">
                  <h3 className="text-sm font-semibold text-[#1C1E21]">
                    Colour Direction
                  </h3>
                  <p className="mt-1 text-xs text-[#6E747E]">
                    Base palette used in this reference layout.
                  </p>
                  <div className="mt-3 space-y-2">
                    {template.palette?.map((hex) => (
                      <div key={hex} className="flex items-center gap-2.5">
                        <span
                          className="h-6 w-6 rounded-md border border-black/15"
                          style={{ backgroundColor: hex }}
                        />
                        <span className="font-mono text-xs text-[#555B64]">{hex}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col-reverse gap-2.5 border-t border-[#E6E8EC] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-lg border border-[#D9DCE2] bg-white px-4 py-2 text-sm font-medium text-[#555B64] transition-colors hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              >
                Close Preview
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelect(template);
                  onClose();
                }}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                  isSelected
                    ? 'border border-[#3B5BDB]/30 bg-[#EEF2FF] text-[#3B5BDB] hover:bg-[#E0E7FF]'
                    : 'bg-[#3B5BDB] text-white hover:bg-[#324EC2]'
                }`}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {isSelected ? 'Remove from Selection' : 'Add to Selection'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}


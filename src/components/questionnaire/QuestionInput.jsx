import { Check } from 'lucide-react';
import ColorThemeSelector from './ColorThemeSelector';

export default function QuestionInput({
  question,
  value,
  onChange,
  error,
  projectName = '',
  websiteCategory = '',
}) {
  if (!question) return null;

  if (question.type === 'text') {
    return (
      <div>
        <input
          type="text"
          id={`question-${question.id}`}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={question.placeholder || 'Enter your answer...'}
          aria-invalid={Boolean(error)}
          className={`w-full rounded-lg border bg-white px-4 py-3 text-base text-[#1C1E21] placeholder:text-[#8B929C] transition-colors focus:outline-none ${
            error
              ? 'border-[#C92A2A] focus:border-[#C92A2A]'
              : 'border-[#D9DCE2] focus:border-[#3B5BDB]'
          }`}
        />
      </div>
    );
  }

  if (question.type === 'textarea') {
    return (
      <div>
        <textarea
          id={`question-${question.id}`}
          rows={4}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={question.placeholder || 'Describe your requirements...'}
          aria-invalid={Boolean(error)}
          className={`w-full resize-none rounded-lg border bg-white px-4 py-3 text-base leading-relaxed text-[#1C1E21] placeholder:text-[#8B929C] transition-colors focus:outline-none ${
            error
              ? 'border-[#C92A2A] focus:border-[#C92A2A]'
              : 'border-[#D9DCE2] focus:border-[#3B5BDB]'
          }`}
        />
      </div>
    );
  }

  if (question.type === 'single-choice') {
    return (
      <div role="radiogroup" aria-label={question.question} className="space-y-2.5">
        {question.options?.map((option) => {
          const isSelected = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(option.value)}
              className={`flex w-full cursor-pointer items-start justify-between gap-4 rounded-lg border p-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                isSelected
                  ? 'border-[#3B5BDB] bg-[#F5F7FF]'
                  : 'border-[#E2E4E9] bg-white hover:border-[#C5CAD3] hover:bg-[#FAFAF8]'
              }`}
            >
              <div>
                <p className="text-sm font-medium text-[#1C1E21] sm:text-[15px]">
                  {option.label}
                </p>
                {option.hint && (
                  <p className="mt-0.5 text-xs text-[#6E747E] sm:text-sm">
                    {option.hint}
                  </p>
                )}
              </div>
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                  isSelected
                    ? 'border-[#3B5BDB] bg-[#3B5BDB] text-white'
                    : 'border-[#C5CAD3] bg-white'
                }`}
              >
                {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  if (question.type === 'multiple-choice') {
    const selectedList = Array.isArray(value) ? value : [];

    const toggleOption = (optionValue) => {
      if (selectedList.includes(optionValue)) {
        onChange(selectedList.filter((item) => item !== optionValue));
      } else {
        onChange([...selectedList, optionValue]);
      }
    };

    return (
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {question.options?.map((option) => {
          const isSelected = selectedList.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              role="checkbox"
              aria-checked={isSelected}
              onClick={() => toggleOption(option.value)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5BDB] ${
                isSelected
                  ? 'border-[#3B5BDB] bg-[#F5F7FF]'
                  : 'border-[#E2E4E9] bg-white hover:border-[#C5CAD3] hover:bg-[#FAFAF8]'
              }`}
            >
              <span className="text-sm font-medium text-[#1C1E21]">
                {option.label}
              </span>
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                  isSelected
                    ? 'border-[#3B5BDB] bg-[#3B5BDB] text-white'
                    : 'border-[#C5CAD3] bg-white'
                }`}
              >
                {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  if (question.type === 'color-picker') {
    return (
      <ColorThemeSelector
        value={value}
        presets={question.presets || []}
        onChange={onChange}
        projectName={projectName}
        websiteCategory={websiteCategory}
      />
    );
  }

  if (question.type === 'contact') {
    const contact = value || { fullName: '', email: '', notes: '' };
    const updateField = (field, fieldValue) => {
      onChange({
        ...contact,
        [field]: fieldValue,
      });
    };

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-fullName"
              className="mb-1.5 block text-xs font-medium text-[#555B64]"
            >
              Full Name <span className="text-[#C92A2A]">*</span>
            </label>
            <input
              id="contact-fullName"
              type="text"
              value={contact.fullName || ''}
              onChange={(e) => updateField('fullName', e.target.value)}
              placeholder="Alex Morgan"
              className="w-full rounded-lg border border-[#D9DCE2] bg-white px-3.5 py-2.5 text-sm text-[#1C1E21] placeholder:text-[#8B929C] focus:border-[#3B5BDB] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-medium text-[#555B64]"
            >
              Email Address <span className="text-[#C92A2A]">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              value={contact.email || ''}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="alex@company.com"
              className="w-full rounded-lg border border-[#D9DCE2] bg-white px-3.5 py-2.5 text-sm text-[#1C1E21] placeholder:text-[#8B929C] focus:border-[#3B5BDB] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-notes"
            className="mb-1.5 block text-xs font-medium text-[#555B64]"
          >
            Additional Timeline or Notes (optional)
          </label>
          <textarea
            id="contact-notes"
            rows={2}
            value={contact.notes || ''}
            onChange={(e) => updateField('notes', e.target.value)}
            placeholder="e.g., Aiming to launch within 4 weeks."
            className="w-full resize-none rounded-lg border border-[#D9DCE2] bg-white px-3.5 py-2.5 text-sm text-[#1C1E21] placeholder:text-[#8B929C] focus:border-[#3B5BDB] focus:outline-none"
          />
        </div>
      </div>
    );
  }

  return null;
}


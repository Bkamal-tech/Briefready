import { motion } from 'framer-motion';
import QuestionInput from './QuestionInput';

export default function QuestionCard({
  question,
  value,
  onChange,
  error,
  projectName = '',
  websiteCategory = '',
}) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-[#E6E8EC] bg-white p-6 shadow-[0_1px_4px_rgba(16,24,40,0.03)] sm:p-8"
    >
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-[#1C1E21] sm:text-2xl">
          {question.question}
        </h2>
        {question.description && (
          <p className="mt-2 text-sm leading-relaxed text-[#555B64]">
            {question.description}
          </p>
        )}
      </div>

      <QuestionInput
        question={question}
        value={value}
        onChange={onChange}
        error={error}
        projectName={projectName}
        websiteCategory={websiteCategory}
      />

      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-[#C92A2A]">
          {error}
        </p>
      )}
    </motion.div>
  );
}


export const COLOR_PALETTE_PRESETS = [
  {
    name: 'Indigo & Slate',
    primary: '#3B5BDB',
    secondary: '#EEF2FF',
    accentText: '#1C1E21',
  },
  {
    name: 'Forest & Cream',
    primary: '#2F6F5E',
    secondary: '#E6F2EE',
    accentText: '#1C1E21',
  },
  {
    name: 'Charcoal & Amber',
    primary: '#1F242D',
    secondary: '#F5E6CC',
    accentText: '#1C1E21',
  },
  {
    name: 'Terracotta & Sand',
    primary: '#B85D43',
    secondary: '#F9ECE7',
    accentText: '#1C1E21',
  },
  {
    name: 'Deep Navy & Sky',
    primary: '#1E3A5F',
    secondary: '#DCE8F5',
    accentText: '#1C1E21',
  },
  {
    name: 'Plum & Rose Mist',
    primary: '#6D3B5E',
    secondary: '#F4EAF1',
    accentText: '#1C1E21',
  },
];

// Keep COLOR_PRESETS exported for backward compatibility if referenced
export const COLOR_PRESETS = COLOR_PALETTE_PRESETS;

export const MOCK_QUESTIONS = [
  {
    id: 'project_name',
    section: 'Project Basics',
    type: 'text',
    required: true,
    question: 'What is the name of your project or brand?',
    description: 'This helps personalize your project brief and homepage layout previews.',
    placeholder: 'e.g., Atelier North, PulseDesk, Studio Vera',
  },
  {
    id: 'website_category',
    section: 'Project Basics',
    type: 'single-choice',
    required: true,
    question: 'Which category best describes the website you want to build?',
    description: 'Select the option that most closely matches your primary business model.',
    options: [
      {
        value: 'ecommerce',
        label: 'E-commerce Store',
        hint: 'Sell physical or digital products online',
      },
      {
        value: 'saas',
        label: 'SaaS / Software Product',
        hint: 'Showcase a digital tool, pricing, and signups',
      },
      {
        value: 'portfolio',
        label: 'Portfolio / Creative Studio',
        hint: 'Highlight case studies, work samples, and inquiries',
      },
      {
        value: 'service',
        label: 'Company / Service Business',
        hint: 'Present services, trust signals, and lead capture',
      },
      {
        value: 'editorial',
        label: 'Editorial / Publication',
        hint: 'Publish articles, guides, and curated stories',
      },
    ],
  },
  {
    id: 'target_audience',
    section: 'Project Basics',
    type: 'textarea',
    required: true,
    question: 'Who is your target audience, and what is the main action they should take?',
    description: 'Describe the people visiting your site and what success looks like for a first visit.',
    placeholder:
      'e.g., Independent fashion shoppers looking for sustainable everyday essentials to browse and purchase easily.',
  },
  {
    id: 'visual_style',
    section: 'Brand & Visual Style',
    type: 'single-choice',
    required: true,
    question: 'Which visual direction feels closest to your brand?',
    description: 'We will use this to prioritize homepage layout references for you.',
    options: [
      {
        value: 'minimal-editorial',
        label: 'Minimal & Editorial',
        hint: 'Generous whitespace, crisp typography, calm layout',
      },
      {
        value: 'modern-saas',
        label: 'Modern Structured SaaS',
        hint: 'Clear hierarchy, product framing, balanced grids',
      },
      {
        value: 'warm-crafted',
        label: 'Warm & Crafted',
        hint: 'Soft neutral surfaces, approachable tone, organic spacing',
      },
      {
        value: 'bold-contrast',
        label: 'Bold & High-Contrast',
        hint: 'Strong typographic presence and focused callouts',
      },
    ],
  },
  {
    id: 'color_scheme',
    section: 'Brand & Visual Style',
    type: 'color-picker',
    required: true,
    question: 'Choose your primary and secondary brand colours',
    description:
      'Pick a curated palette or fine-tune primary and secondary colours with the colour wheel while previewing your homepage live.',
    presets: COLOR_PALETTE_PRESETS,
  },
  {
    id: 'core_features',
    section: 'Structure & Features',
    type: 'multiple-choice',
    required: true,
    minSelections: 1,
    question: 'Which homepage sections and features do you need?',
    description: 'Choose all elements that should be represented in your project brief.',
    options: [
      { value: 'hero-cta', label: 'Hero Banner & Primary CTA' },
      { value: 'catalog-showcase', label: 'Product or Service Showcase' },
      { value: 'how-it-works', label: 'How It Works / Process Steps' },
      { value: 'testimonials', label: 'Customer Reviews & Social Proof' },
      { value: 'pricing', label: 'Pricing Tiers or Packages' },
      { value: 'about-story', label: 'Brand Story / About Section' },
      { value: 'contact-form', label: 'Contact & Inquiry Form' },
      { value: 'newsletter', label: 'Newsletter / Email Capture' },
    ],
  },
  {
    id: 'contact_details',
    section: 'Contact Information',
    type: 'contact',
    required: true,
    question: 'Who should this project brief be prepared for?',
    description: 'Used to label your final brief summary before review and submission.',
  },
];

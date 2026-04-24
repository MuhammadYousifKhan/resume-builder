export const templateCatalog = [
  {
    id: "classic",
    name: "Classic",
    category: "business",
    tags: ["professional", "simple", "executive"],
    recommendedFields: ["business", "finance", "healthcare"],
    accentColor: "#3b82f6",
    preview:
      "A clean, traditional resume format with clear sections and professional typography.",
  },
  {
    id: "modern",
    name: "Modern",
    category: "tech",
    tags: ["modern", "clean", "startup"],
    recommendedFields: ["tech", "marketing", "student"],
    accentColor: "#10b981",
    preview:
      "Sleek design with strategic use of color and modern font choices.",
  },
  {
    id: "minimal-image",
    name: "Minimal Image",
    category: "student",
    tags: ["portfolio", "creative", "fresh"],
    recommendedFields: ["student", "marketing", "tech"],
    accentColor: "#8b5cf6",
    preview: "Minimal design with a single image and clean typography.",
  },
  {
    id: "minimal",
    name: "Minimal",
    category: "student",
    tags: ["clean", "entry-level", "simple"],
    recommendedFields: ["student", "business", "finance"],
    accentColor: "#64748b",
    preview: "Ultra-clean design that puts your content front and center.",
  },
  {
    id: "creativeVisual",
    name: "Creative Visual",
    category: "marketing",
    tags: ["creative", "bold", "visual"],
    recommendedFields: ["marketing", "creative", "student"],
    accentColor: "#f59e0b",
    preview:
      "A visually engaging layout with timelines and accent colors for a modern, dynamic presentation.",
  },
  {
    id: "minimalist",
    name: "Minimalist",
    category: "tech",
    tags: ["ats", "structured", "modern"],
    recommendedFields: ["tech", "finance", "business"],
    accentColor: "#0ea5e9",
    preview:
      "A clean, bold design with structured sections and modern typography.",
  },
  {
    id: "modernProTemplate",
    name: "Modern Pro Template",
    category: "tech",
    tags: ["ats", "senior", "professional"],
    recommendedFields: ["tech", "business", "finance"],
    accentColor: "#1e40af",
    preview:
      "A clean, executive-style resume template designed for senior professionals with strong ATS compatibility.",
  },
  {
    id: "corporateATSTemplate",
    name: "Corporate ATS Template",
    category: "business",
    tags: ["ats", "corporate", "keyword-heavy"],
    recommendedFields: ["business", "finance", "healthcare"],
    accentColor: "#475569",
    preview:
      "An Applicant Tracking System optimized layout focusing on clarity and keyword visibility.",
  },
];

export const fieldCatalog = {
  tech: {
    label: "Tech",
    defaultTemplate: "modernProTemplate",
    defaultSections: ["summary", "experience", "projects", "skills"],
    tone: "modern",
  },
  business: {
    label: "Business",
    defaultTemplate: "corporateATSTemplate",
    defaultSections: ["summary", "experience", "education", "skills"],
    tone: "corporate",
  },
  student: {
    label: "Student",
    defaultTemplate: "minimal",
    defaultSections: ["education", "projects", "skills", "experience"],
    tone: "clean",
  },
  marketing: {
    label: "Marketing",
    defaultTemplate: "creativeVisual",
    defaultSections: ["summary", "experience", "projects", "skills"],
    tone: "creative",
  },
  finance: {
    label: "Finance",
    defaultTemplate: "classic",
    defaultSections: ["summary", "experience", "education", "skills"],
    tone: "professional",
  },
  healthcare: {
    label: "Healthcare",
    defaultTemplate: "minimalist",
    defaultSections: ["summary", "experience", "education", "certification"],
    tone: "structured",
  },
};

export const defaultField = "tech";

export const normalizeField = (field) => {
  if (!field) return defaultField;

  const normalized = String(field).trim().toLowerCase();
  return fieldCatalog[normalized] ? normalized : defaultField;
};

export const getFieldConfig = (field) => fieldCatalog[normalizeField(field)];

export const getRecommendedTemplates = (field) => {
  const normalizedField = normalizeField(field);

  const recommended = templateCatalog.filter((template) =>
    template.recommendedFields.includes(normalizedField)
  );
  const others = templateCatalog.filter(
    (template) => !template.recommendedFields.includes(normalizedField)
  );

  return [...recommended, ...others];
};

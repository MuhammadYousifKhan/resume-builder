export const templateCatalog = [
  {
    id: "classic",
    name: "Classic",
    category: "business",
    tags: ["professional", "simple", "executive"],
    recommendedFields: ["business", "finance", "healthcare"],
    accentColor: "#3b82f6",
  },
  {
    id: "modern",
    name: "Modern",
    category: "tech",
    tags: ["modern", "clean", "startup"],
    recommendedFields: ["tech", "marketing", "student"],
    accentColor: "#10b981",
  },
  {
    id: "minimal-image",
    name: "Minimal Image",
    category: "student",
    tags: ["portfolio", "creative", "fresh"],
    recommendedFields: ["student", "marketing", "tech"],
    accentColor: "#8b5cf6",
  },
  {
    id: "minimal",
    name: "Minimal",
    category: "student",
    tags: ["clean", "entry-level", "simple"],
    recommendedFields: ["student", "business", "finance"],
    accentColor: "#64748b",
  },
  {
    id: "creativeVisual",
    name: "Creative Visual",
    category: "marketing",
    tags: ["creative", "bold", "visual"],
    recommendedFields: ["marketing", "creative", "student"],
    accentColor: "#f59e0b",
  },
  {
    id: "minimalist",
    name: "Minimalist",
    category: "tech",
    tags: ["ats", "structured", "modern"],
    recommendedFields: ["tech", "finance", "business"],
    accentColor: "#0ea5e9",
  },
  {
    id: "modernProTemplate",
    name: "Modern Pro Template",
    category: "tech",
    tags: ["ats", "senior", "professional"],
    recommendedFields: ["tech", "business", "finance"],
    accentColor: "#1e40af",
  },
  {
    id: "corporateATSTemplate",
    name: "Corporate ATS Template",
    category: "business",
    tags: ["ats", "corporate", "keyword-heavy"],
    recommendedFields: ["business", "finance", "healthcare"],
    accentColor: "#475569",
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

  return templateCatalog
    .filter((template) => template.recommendedFields.includes(normalizedField))
    .concat(
      templateCatalog.filter(
        (template) => !template.recommendedFields.includes(normalizedField)
      )
    );
};
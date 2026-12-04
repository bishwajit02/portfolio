// Research projects. Add entries here; the Research section updates automatically.
// While this list is empty, the site shows a "coming soon" state.

// Charts are drawn from these numbers (see ResearchCharts.tsx). Every value comes from the paper.
export type Figure =
  | {
      kind: "stack"; // one 100% bar split into ordered groups
      title: string;
      caption: string;
      unit: string;
      segments: { label: string; value: number; tone: "neutral" | 1 | 2 | 3 }[];
    }
  | {
      kind: "bars"; // horizontal bars on a 0..max scale
      title: string;
      caption: string;
      max: number;
      format: "r2" | "percent";
      rows: { label: string; value: number; note?: string; tone?: "neutral" | 1 | 2 | 3 }[];
    };

export type ResearchWork = {
  title: string;
  field: string;
  affiliation?: string;
  collaborators?: string;
  summary: string;
  tags?: string[];
  figures?: Figure[];
  links?: { paper?: string; code?: string; data?: string; slides?: string };
};

export const research: ResearchWork[] = [
  {
    title: "A Lagrangian stability index for mass-transferring, magnetically braked binaries",
    field: "Astrophysics · Machine learning",
    affiliation: "University of Chittagong",
    collaborators: "with Bristy Nath, Nushrat Mahejabeen Tanha and Anannya Dey",
    summary:
      "A stability index χ derived from a modified two-body Lagrangian, applied to all 443,205 Gaia DR3 binary orbits, with an audit of what machine-learning surrogates can actually learn from it.",
    tags: ["Lagrangian mechanics", "Gaia DR3", "XGBoost", "PyTorch", "Python"],
    figures: [
      {
        kind: "stack",
        title: "Fate of 442,286 binaries in 10 Gyr",
        caption: "Magnetic-braking index χ at 10 Gyr. Systems wider than 10 days are not coupled to braking.",
        unit: "systems",
        segments: [
          { label: "Uncoupled (P > 10 d)", value: 312635, tone: "neutral" },
          { label: "Stable", value: 27227, tone: 1 },
          { label: "Transition", value: 22334, tone: 2 },
          { label: "Rapidly evolving", value: 80090, tone: 3 },
        ],
      },
      {
        kind: "bars",
        title: "What can ML learn beyond orbital period?",
        caption: "Cross-validated R² of XGBoost predicting the observational index from each feature set.",
        max: 1,
        format: "r2",
        rows: [
          { label: "All 31 features", value: 0.9998 },
          { label: "Orbital period only", value: 0.9998 },
          { label: "Without period-derived features", value: 0 },
          { label: "Independent Gaia fields", value: 0.278 },
          { label: "Control: shuffled target", value: 0, tone: "neutral" },
        ],
      },
      {
        kind: "bars",
        title: "Eclipsing binaries already in contact",
        caption: "Share with Roche-lobe-filling light curves rises with the index, an independent sanity check.",
        max: 60,
        format: "percent",
        rows: [
          { label: "Stable", value: 0.25, note: "n = 6,918", tone: 1 },
          { label: "Transition", value: 2.1, note: "n = 12,908", tone: 2 },
          { label: "Rapidly evolving", value: 57.5, note: "n = 66,826", tone: 3 },
        ],
      },
    ],
    links: {},
  },
];

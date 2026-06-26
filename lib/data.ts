export type IdeaCategory = "app" | "website" | "product" | "hardware" | "overig";
export type IdeaStatus = "inbox" | "uitwerking" | "gebouwd" | "geparkeerd";

export type Idea = {
  id: string;
  title: string;
  description: string;
  category: IdeaCategory;
  status: IdeaStatus;
  createdAt: string;
};

export const categoryOptions: IdeaCategory[] = [
  "app",
  "website",
  "product",
  "hardware",
  "overig",
];

export const statusOptions: IdeaStatus[] = [
  "inbox",
  "uitwerking",
  "gebouwd",
  "geparkeerd",
];

export const mockIdeas: Idea[] = [
  {
    id: "quick-brief",
    title: "Quick Brief",
    description:
      "Een mobiele app die ruwe notities omzet naar een compacte briefing met doelen, risico's en eerstvolgende acties.",
    category: "app",
    status: "uitwerking",
    createdAt: "2026-06-22T09:15:00.000Z",
  },
  {
    id: "makers-directory",
    title: "Makers Directory",
    description:
      "Een gecureerde website waar lokale makers hun diensten, beschikbaarheid en portfolio op een rustige manier kunnen publiceren.",
    category: "website",
    status: "inbox",
    createdAt: "2026-06-24T14:40:00.000Z",
  },
  {
    id: "desk-orbit",
    title: "Desk Orbit",
    description:
      "Een modulair bureau-accessoire voor kabels, notities en dagelijkse tools, ontworpen voor kleine werkplekken.",
    category: "product",
    status: "geparkeerd",
    createdAt: "2026-06-10T18:05:00.000Z",
  },
  {
    id: "plant-pulse",
    title: "Plant Pulse",
    description:
      "Een kleine sensor die vocht, licht en temperatuur meet en een simpele status teruggeeft zonder complexe dashboards.",
    category: "hardware",
    status: "gebouwd",
    createdAt: "2026-05-29T11:25:00.000Z",
  },
  {
    id: "tiny-rituals",
    title: "Tiny Rituals",
    description:
      "Een verzameling micro-routines voor teams die minder meetings willen en toch zicht houden op voortgang en energie.",
    category: "overig",
    status: "inbox",
    createdAt: "2026-06-18T07:50:00.000Z",
  },
  {
    id: "invoice-lens",
    title: "Invoice Lens",
    description:
      "Een webtool die facturen scant op ontbrekende gegevens, afwijkende btw-regels en onduidelijke betaalvoorwaarden.",
    category: "website",
    status: "uitwerking",
    createdAt: "2026-06-25T16:10:00.000Z",
  },
  {
    id: "focus-token",
    title: "Focus Token",
    description:
      "Een fysiek NFC-token dat je laptop in een vooraf gekozen focusprofiel zet zodra je het op je bureau legt.",
    category: "hardware",
    status: "inbox",
    createdAt: "2026-06-20T12:30:00.000Z",
  },
];

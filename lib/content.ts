export type ServiceItem = {
  name: string;
  description: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  eyebrow: string;
  items: ServiceItem[];
};

export const previewServices: ServiceItem[] = [
  {
    name: "Custom Wig Construction",
    description:
      "Hand-tied density mapping, lace customization, and a tailored hairline for a second-skin finish.",
  },
  {
    name: "Frontal Installation",
    description:
      "Glueless or adhesive options with melt-down blending and perimeter protection for a clean, flat lay.",
  },
  {
    name: "Closure Installation",
    description:
      "Natural parting placement, scalp mimicry, and tension-aware stitching for long-wear comfort.",
  },
  {
    name: "Sew-In & Weave",
    description:
      "Track placement that respects your edges, with even tension and a smooth, brushable drape.",
  },
  {
    name: "Wig Styling & Finish",
    description:
      "Curls, silk presses, and editorial shaping that holds from day meetings to evening events.",
  },
  {
    name: "Color & Revamp",
    description:
      "Single-process color, dimensional highlights, and wig revival services to refresh older units.",
  },
];

export const fullServiceCatalog: ServiceCategory[] = [
  {
    id: "wigs",
    eyebrow: "Atelier",
    title: "Custom Wigs & Construction",
    items: [
      {
        name: "Full Custom Build",
        description:
          "Measurements, cap selection, ventilation plan, and finishing trims for a bespoke silhouette.",
      },
      {
        name: "Lace Customization",
        description:
          "Plucking, tinting, and perimeter refinement so the lace disappears into your skin tone.",
      },
      {
        name: "Density & Layering",
        description:
          "Strategic layering for movement without bulk, calibrated to your preferred part and crown.",
      },
      {
        name: "Cap Repair & Resize",
        description:
          "Elastic refresh, band reinforcement, and cap adjustments for a secure, headache-free fit.",
      },
      {
        name: "Maintenance Plan",
        description:
          "Scheduled refresh visits for wash, style reset, and lace check-ins to extend unit life.",
      },
    ],
  },
  {
    id: "installations",
    eyebrow: "Lace",
    title: "Frontal & Closure Installations",
    items: [
      {
        name: "Frontal Install",
        description:
          "Ear-to-ear alignment, adhesive or glueless options, and melt styling for seamless edges.",
      },
      {
        name: "Closure Install",
        description:
          "Stable base stitching with natural parting and minimal leave-out for protective coverage.",
      },
      {
        name: "Glueless Frontal",
        description:
          "Elastic band method with adjustable tension and perimeter protection for sensitive skin.",
      },
      {
        name: "Re-Install & Refresh",
        description:
          "Safe removal, cleanse, and reapplication with lace detox and hairline detail touch-up.",
      },
      {
        name: "Lace Melt Finish",
        description:
          "Baby hair styling, perimeter blending, and sheen balance for camera-ready results.",
      },
    ],
  },
  {
    id: "styling",
    eyebrow: "Studio",
    title: "Sew-ins, Styling & Protective Work",
    items: [
      {
        name: "Traditional Sew-In",
        description:
          "Braid foundation, track layout, and stitch tension mapped for comfort and longevity.",
      },
      {
        name: "Wig Styling Session",
        description:
          "Heat styling, pin curls, and finishing spray tailored to your face shape and event brief.",
      },
      {
        name: "Braid-Down Prep",
        description:
          "Flat foundation patterns that reduce bulk and keep installs smooth under lace.",
      },
      {
        name: "Ponytail & Upstyle",
        description:
          "Sculpted height, secure anchoring, and flyaway control for formal and editorial looks.",
      },
      {
        name: "Protective Reset",
        description:
          "Moisture treatment, trim consultation, and take-down support between long-wear styles.",
      },
    ],
  },
  {
    id: "color",
    eyebrow: "Color Lab",
    title: "Color, Toning & Revamp",
    items: [
      {
        name: "Single Process Color",
        description:
          "Even saturation from root to ends with strand tests for predictable lift and tone.",
      },
      {
        name: "Dimensional Highlights",
        description:
          "Face-framing placement and soft transitions that read expensive under natural light.",
      },
      {
        name: "Toner Refresh",
        description:
          "Brass control and glossing to keep blondes cool and brunettes rich between full services.",
      },
      {
        name: "Wig Revamp",
        description:
          "Detangle protocol, steam smoothing, weft repair, and style reset for tired units.",
      },
      {
        name: "Deep Steam Treatment",
        description:
          "Hydration infusion and cuticle smoothing to restore bounce before color or install work.",
      },
    ],
  },
];

export const testimonials = [
  {
    quote:
      "The install melted like film. I flew straight to a gala and the hairline stayed flawless under flash.",
    name: "Danielle M.",
    role: "Editorial producer",
  },
  {
    quote:
      "I needed a wig that could survive back-to-back shoots. The cap fit is precise and the color reads rich, not flat.",
    name: "Renee K.",
    role: "Commercial talent",
  },
  {
    quote:
      "Closure work is usually bulky on me. Here the part sits naturally and my edges feel protected.",
    name: "Aisha L.",
    role: "Attorney",
  },
  {
    quote:
      "Revamp service brought an older unit back to life. Texture, movement, and shine feel brand new.",
    name: "Monica P.",
    role: "Founder",
  },
];

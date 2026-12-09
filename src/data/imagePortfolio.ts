import iBelieve from "@/assets/believe_set.png";
import iJewellery from "@/assets/jewellery_bust.jpg";
import kundanSilver from "@/assets/kundan_silver.jpg";
import sareeHeritage from "@/assets/saree_heritage.jpg";
import iSkin from "@/assets/skin_closeup.jpg";

/**
 * Product & Campaign Photography Registry (`src/data/imagePortfolio.ts`)
 *
 * How to add new studio image shoots (built to scale to 50+ items):
 * 1. Save your optimized `.jpg`, `.png`, or `.webp` still in `src/assets/`.
 * 2. Import it at the top of this file (`import myNewShot from "@/assets/my_new_shot.jpg";`).
 * 3. Append a new `ImagePortfolioItem` entry to `IMAGE_PORTFOLIO` using one of the
 *    `IMAGE_FILTERS` categories (excluding `"All"`), a short `styleTag`, and `aspectRatio`.
 * 4. To replace the `"attar-upload-slot"` placeholder once an attar shoot is ready,
 *    set its `imageUrl` to the imported asset, update `title` / `styleTag`, and remove `isPlaceholder`.
 */

export const IMAGE_FILTERS = [
  "All",
  "E-Commerce Catalog",
  "Editorial & Lifestyle",
  "On-Model & Lookbook",
  "Jewellery & Luxury",
  "Skincare & Beauty",
  "Attar & Fragrance",
] as const;

export type ImageFilterCategory = (typeof IMAGE_FILTERS)[number];

export interface ImagePortfolioItem {
  id: string;
  title: string;
  category: Exclude<ImageFilterCategory, "All">;
  styleTag: string;
  imageUrl: string;
  aspectRatio: "4:5" | "3:4" | "1:1" | "9:16";
  isPlaceholder?: boolean;
}

export const IMAGE_PORTFOLIO: ImagePortfolioItem[] = [
  {
    id: "hydra-glow-serum-still",
    title: "Hydra-Glow Serum Natural Skin Finish",
    category: "Skincare & Beauty",
    styleTag: "Macro Skin & Serum Finish",
    imageUrl: iSkin,
    aspectRatio: "4:5",
  },
  {
    id: "bridal-kundan-pearl-velvet",
    title: "Bridal Kundan & Pearl Choker Velvet Display",
    category: "Jewellery & Luxury",
    styleTag: "Stone-Setting Editorial Still",
    imageUrl: iJewellery,
    aspectRatio: "4:5",
  },
  {
    id: "tailored-coord-loungewear-still",
    title: "Tailored Co-Ord Loungewear Editorial Still",
    category: "On-Model & Lookbook",
    styleTag: "On-Model Studio Lookbook",
    imageUrl: iBelieve,
    aspectRatio: "4:5",
  },
  {
    id: "indigo-saree-courtyard-still",
    title: "Indigo Block-Print Saree Courtyard Still",
    category: "Editorial & Lifestyle",
    styleTag: "Heritage Courtyard Lifestyle",
    imageUrl: sareeHeritage,
    aspectRatio: "4:5",
  },
  {
    id: "kundan-silver-catalog-still",
    title: "Silver Kundan Necklace Studio Plate",
    category: "E-Commerce Catalog",
    styleTag: "Clean Catalog Detail Plate",
    imageUrl: kundanSilver,
    aspectRatio: "4:5",
  },
  {
    id: "attar-upload-slot",
    title: "Attar & Fragrance Showcase Slot Ready",
    category: "Attar & Fragrance",
    styleTag: "Send bottle photo to add",
    imageUrl: "",
    aspectRatio: "4:5",
    isPlaceholder: true,
  },
];

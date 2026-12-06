import vPizza from "@/assets/chef_pizza.mp4";
import vPolo from "@/assets/polo_shirt.mp4";
import vCream from "@/assets/skincare_cream.mp4";
import vAlley from "@/assets/alley_fashion.mp4";
import vStorefront from "@/assets/storefront_aerial.mp4";
import vWatch from "@/assets/luxury_watch.mp4";
import vJewelry from "@/assets/jewelry_palace.mp4";
import iBelieve from "@/assets/believe_set.png";
import iSkin from "@/assets/skin_closeup.jpg";
import iJewellery from "@/assets/jewellery_bust.jpg";
import vOats from "@/assets/oats_review.mp4";
import vChikankariMacro from "@/assets/chikankari_macro.mp4";
import vKurtaModel from "@/assets/kurta_model.mp4";
import vWhey from "@/assets/whey_gold_gym.mp4";
import iAttar from "@/assets/attar_bottles_abrar.png";
import vBlockPrintCottonBedding from "@/assets/block_print_cotton_bedding.mp4";
import vKutchAjrakhHandbag from "@/assets/kutch_ajrakh_handbag.mp4";
import vKansaThaliSet from "@/assets/kansa_thali_set.mp4";
import vIndigoBlockPrintSaree from "@/assets/indigo_block_print_saree.mp4";
import vEmeraldStatementNecklace from "@/assets/emerald_statement_necklace.mp4";
import vMangoAvakayaPickle from "@/assets/mango_avakaya_pickle.mp4";
import vAgarbattiMasterRange from "@/assets/agarbatti_master_range.mp4";
import vDevotionalAgarbattiRitual from "@/assets/devotional_agarbatti_ritual.mp4";
import vGenerationalHeritageAgarbatti from "@/assets/generational_heritage_agarbatti.mp4";

export const FILTERS = [
  "All",
  "Skincare & Beauty",
  "Fashion & Apparel",
  "Food & Beverage",
  "Jewellery & Luxury",
  "Home & Living",
  "Incense & Agarbatti",
  "Attar & Fragrance",
  "Local Business & Storefront",
] as const;

export type FilterCategory = (typeof FILTERS)[number];

export type PortfolioItem = {
  src: string;
  title: string;
  tag: string;
  metric: string;
  media?: "video" | "image";
  category: Exclude<FilterCategory, "All">;
  story?: boolean;
  isNew?: boolean;
};

export const WORK: PortfolioItem[] = [
  {
    src: vMangoAvakayaPickle,
    title: "Hand-Pounded Mango Avakaya Pickle — Traditional Craft Story Ad",
    tag: "Spoken Hook + Craving Proof",
    metric: "Artisanal Food D2C · 9:16 Reels Ad",
    category: "Food & Beverage",
    story: true,
    isNew: true,
  },
  {
    src: vAgarbattiMasterRange,
    title: "Traditional Agarbatti Collection — Master Range Showcase Ad",
    tag: "Packaging & Range Reveal",
    metric: "Incense & Pooja D2C · 9:16 Catalog Ad",
    category: "Incense & Agarbatti",
    isNew: true,
  },
  {
    src: vDevotionalAgarbattiRitual,
    title: "Devotional Aromatic Agarbatti — Temple Hymn & Pooja Film",
    tag: "Devotional Hymn & Diya Hook",
    metric: "Incense & Pooja D2C · 9:16 Brand Film",
    category: "Incense & Agarbatti",
    isNew: true,
  },
  {
    src: vGenerationalHeritageAgarbatti,
    title: "Artisanal Herbal Agarbatti — Generational Heritage Film",
    tag: "Family Heritage & Craft Hook",
    metric: "Heritage Incense D2C · 9:16 Brand Film",
    category: "Incense & Agarbatti",
    isNew: true,
  },
  {
    src: vEmeraldStatementNecklace,
    title: "Anti-Tarnish Emerald Statement Necklace — Everyday Luxury Ad",
    tag: "Problem-Solution Hook",
    metric: "Jewellery D2C · 9:16 Reels Ad",
    category: "Jewellery & Luxury",
    isNew: true,
  },
  {
    src: vBlockPrintCottonBedding,
    title: "Hand-Block Printed Cotton Bedding — Morning Drape Film",
    tag: "Drape & Texture Hook",
    metric: "Home & Living · 9:16 Brand Film",
    category: "Home & Living",
  },
  {
    src: vKutchAjrakhHandbag,
    title: "Handcrafted Ajrakh Leather Handbag — Heritage Craft Film",
    tag: "Block-Print & Craft Hook",
    metric: "Artisanal Fashion D2C · 9:16 Brand Film",
    category: "Fashion & Apparel",
  },
  {
    src: vKansaThaliSet,
    title: "Pure Kansa Engraved Thali Set — Chime Hook & Craft Ad",
    tag: "ASMR Chime + Spoken Hook",
    metric: "Artisanal Tableware · 9:16 Reels Ad",
    category: "Home & Living",
    story: true,
  },
  {
    src: vIndigoBlockPrintSaree,
    title: "Indigo Block-Print Cotton Saree — Courtyard Drape Film",
    tag: "Pallu Flow & Drape",
    metric: "Ethnic Wear D2C · 9:16 Lookbook Film",
    category: "Fashion & Apparel",
  },
  {
    src: vJewelry,
    title: "Heritage Polki & Kundan Bridal Suite — Palace Film",
    tag: "Exact Stone & Meenakari",
    metric: "Fine Jewellery · 9:16 Festive Spot",
    category: "Jewellery & Luxury",
  },
  {
    src: vChikankariMacro,
    title: "Chikankari Threadwork Macro Proof",
    tag: "Threadwork Detail",
    metric: "Fashion & Apparel · 9:16 Film",
    category: "Fashion & Apparel",
  },
  {
    src: vKurtaModel,
    title: "Festive Maroon Kurta Studio Film",
    tag: "Festive Lookbook",
    metric: "Fashion & Apparel · 9:16 Film",
    category: "Fashion & Apparel",
  },
  {
    src: vPizza,
    title: "Wood-Fired Artisanal Pizza — Oven-to-Table Spot",
    tag: "Oven-to-Table Story",
    metric: "QSR & Dining · 9:16 Tabletop Ad",
    category: "Food & Beverage",
  },
  {
    src: vPolo,
    title: "Piqué Cotton Polo — Fit & Collar Structure Film",
    tag: "True-to-Sample Weave",
    metric: "Menswear D2C · 9:16 Lookbook Ad",
    category: "Fashion & Apparel",
  },
  {
    src: vCream,
    title: "Barrier Repair Night Crème — Pedestal Commercial",
    tag: "Product Detail",
    metric: "Clinical Skincare · 9:16 Product Film",
    category: "Skincare & Beauty",
  },
  {
    src: vAlley,
    title: "Heavyweight Streetwear Hoodie — Urban Motion Ad",
    tag: "Natural Fabric Drape",
    metric: "Apparel Drop · 9:16 Reels Ad",
    category: "Fashion & Apparel",
  },
  {
    src: vStorefront,
    title: "Flagship Showroom Launch — Drone-to-Doorway Reveal",
    tag: "Storefront Reveal",
    metric: "Retail Flagship · 9:16 Location Ad",
    category: "Local Business & Storefront",
  },
  {
    src: vWatch,
    title: "Automatic Chronograph — Brushed Steel & Dial Close-Up",
    tag: "Dial & Case Detail",
    metric: "Luxury Horology · 9:16 Product Spot",
    category: "Jewellery & Luxury",
  },
  {
    src: vOats,
    title: "High-Protein Breakfast Oats — Kitchen Prep Ad",
    tag: "Morning Routine",
    metric: "Food & Wellness · 9:16 Spot",
    category: "Food & Beverage",
    story: true,
  },
  {
    src: vWhey,
    title: "Gold Whey Isolate — Gym Smoke Reveal",
    tag: "Training-Day Story",
    metric: "Food & Beverage · 9:16 Film",
    category: "Food & Beverage",
  },
  {
    src: iSkin,
    title: "Hydra-Glow Serum — Natural Skin Finish Keyframe",
    tag: "Natural Skin Finish",
    metric: "Beauty Campaign Still",
    media: "image",
    category: "Skincare & Beauty",
  },
  {
    src: iJewellery,
    title: "Bridal Kundan & Pearl Choker — Velvet Display Still",
    tag: "Stone-Setting Detail",
    metric: "Bridal Jewellery Still",
    media: "image",
    category: "Jewellery & Luxury",
  },
  {
    src: iBelieve,
    title: "Believe Co-Ord Loungewear — Editorial Still",
    tag: "Print & Fit Detail",
    metric: "Fashion Lookbook Still",
    media: "image",
    category: "Fashion & Apparel",
  },
  {
    src: iAttar,
    title: "Al Abrar Artisanal Attar Duo — Cut-Glass & Gold Cap Campaign",
    tag: "Bottle & Label Detail",
    metric: "Luxury Fragrance Still",
    media: "image",
    category: "Attar & Fragrance",
  },
];

export const CREATOR_STORIES = WORK.filter(({ story }) => story === true);

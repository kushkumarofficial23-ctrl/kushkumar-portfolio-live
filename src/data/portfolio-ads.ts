import vAgarbattiMasterRange from "@/assets/agarbatti_master_range.mp4";
import vAlley from "@/assets/alley_fashion.mp4";
import iBelieve from "@/assets/believe_set.png";
import vAssamTeaInfusion from "@/assets/assam_tea_infusion.mp4";
import vBlockPrintCottonBedding from "@/assets/block_print_cotton_bedding.mp4";
import vPizza from "@/assets/chef_pizza.mp4";
import vChikankariMacro from "@/assets/chikankari_macro.mp4";
import vDevotionalAgarbattiRitual from "@/assets/devotional_agarbatti_ritual.mp4";
import vEmeraldStatementNecklace from "@/assets/emerald_statement_necklace.mp4";
import vGenerationalHeritageAgarbatti from "@/assets/generational_heritage_agarbatti.mp4";
import vIndigoBlockPrintSaree from "@/assets/indigo_block_print_saree.mp4";
import iJewellery from "@/assets/jewellery_bust.jpg";
import vJewelry from "@/assets/jewelry_palace.mp4";
import vKansaThaliSet from "@/assets/kansa_thali_set.mp4";
import vKurtaModel from "@/assets/kurta_model.mp4";
import vKutchAjrakhHandbag from "@/assets/kutch_ajrakh_handbag.mp4";
import vWatch from "@/assets/luxury_watch.mp4";
import vMangoAvakayaPickle from "@/assets/mango_avakaya_pickle.mp4";
import vOats from "@/assets/oats_review.mp4";
import vPolo from "@/assets/polo_shirt.mp4";
import pAgarbattiMasterRange from "@/assets/posters/agarbatti_master_range.jpg";
import pAlley from "@/assets/posters/alley_fashion.jpg";
import pAssamTeaInfusion from "@/assets/posters/assam_tea_infusion.jpg";
import pBlockPrintCottonBedding from "@/assets/posters/block_print_cotton_bedding.jpg";
import pPizza from "@/assets/posters/chef_pizza.jpg";
import pChikankariMacro from "@/assets/posters/chikankari_macro.jpg";
import pDevotionalAgarbattiRitual from "@/assets/posters/devotional_agarbatti_ritual.jpg";
import pEmeraldStatementNecklace from "@/assets/posters/emerald_statement_necklace.jpg";
import pGenerationalHeritageAgarbatti from "@/assets/posters/generational_heritage_agarbatti.jpg";
import pIndigoBlockPrintSaree from "@/assets/posters/indigo_block_print_saree.jpg";
import pJewelry from "@/assets/posters/jewelry_palace.jpg";
import pKansaThaliSet from "@/assets/posters/kansa_thali_set.jpg";
import pKurtaModel from "@/assets/posters/kurta_model.jpg";
import pKutchAjrakhHandbag from "@/assets/posters/kutch_ajrakh_handbag.jpg";
import pWatch from "@/assets/posters/luxury_watch.jpg";
import pMangoAvakayaPickle from "@/assets/posters/mango_avakaya_pickle.jpg";
import pOats from "@/assets/posters/oats_review.jpg";
import pPolo from "@/assets/posters/polo_shirt.jpg";
import pCream from "@/assets/posters/skincare_cream.jpg";
import pStorefront from "@/assets/posters/storefront_aerial.jpg";
import pWhey from "@/assets/posters/whey_gold_gym.jpg";
import vCream from "@/assets/skincare_cream.mp4";
import iSkin from "@/assets/skin_closeup.jpg";
import vStorefront from "@/assets/storefront_aerial.mp4";
import vWhey from "@/assets/whey_gold_gym.mp4";

export const FILTERS = [
  "All",
  "Skincare & Beauty",
  "Fashion & Apparel",
  "Food & Beverage",
  "Jewellery & Luxury",
  "Home & Living",
  "Incense & Agarbatti",
  "Local Business & Storefront",
] as const;

export type FilterCategory = (typeof FILTERS)[number];

export type PortfolioItem = {
  src: string;
  poster?: string;
  title: string;
  tag: string;
  metric: string;
  media?: "video" | "image";
  category: Exclude<FilterCategory, "All">;
  story?: boolean;
  isNew?: boolean;
};

export const HERO_SHOWCASE: PortfolioItem = {
  src: vIndigoBlockPrintSaree,
  poster: pIndigoBlockPrintSaree,
  title: "Indigo Block-Print Cotton Saree Courtyard Drape Film",
  tag: "Pallu Flow & Drape",
  metric: "Ethnic Wear D2C · 9:16 Lookbook Film",
  category: "Fashion & Apparel",
};

export const WORK: PortfolioItem[] = [
  {
    src: vAssamTeaInfusion,
    poster: pAssamTeaInfusion,
    title: "Single-Origin Assam Black Tea Morning Infusion & Pour Film",
    tag: "Macro Steep + Pouch Reveal",
    metric: "Specialty Tea D2C · 9:16 Product Film",
    category: "Food & Beverage",
    isNew: true,
  },
  {
    src: vMangoAvakayaPickle,
    poster: pMangoAvakayaPickle,
    title: "Hand-Pounded Mango Avakaya Pickle Traditional Craft Story Ad",
    tag: "Spoken Hook + Craving Proof",
    metric: "Artisanal Food D2C · 9:16 Reels Ad",
    category: "Food & Beverage",
    story: true,
    isNew: true,
  },
  {
    src: vAgarbattiMasterRange,
    poster: pAgarbattiMasterRange,
    title: "Traditional Agarbatti Collection Master Range Showcase Ad",
    tag: "Packaging & Range Reveal",
    metric: "Incense & Pooja D2C · 9:16 Catalog Ad",
    category: "Incense & Agarbatti",
    isNew: true,
  },
  {
    src: vDevotionalAgarbattiRitual,
    poster: pDevotionalAgarbattiRitual,
    title: "Devotional Aromatic Agarbatti Temple Hymn & Pooja Film",
    tag: "Devotional Hymn & Diya Hook",
    metric: "Incense & Pooja D2C · 9:16 Brand Film",
    category: "Incense & Agarbatti",
    isNew: true,
  },
  {
    src: vGenerationalHeritageAgarbatti,
    poster: pGenerationalHeritageAgarbatti,
    title: "Artisanal Herbal Agarbatti Generational Heritage Film",
    tag: "Family Heritage & Craft Hook",
    metric: "Heritage Incense D2C · 9:16 Brand Film",
    category: "Incense & Agarbatti",
    isNew: true,
  },
  {
    src: vEmeraldStatementNecklace,
    poster: pEmeraldStatementNecklace,
    title: "Anti-Tarnish Emerald Statement Necklace Everyday Luxury Ad",
    tag: "Problem-Solution Hook",
    metric: "Jewellery D2C · 9:16 Reels Ad",
    category: "Jewellery & Luxury",
    isNew: true,
  },
  {
    src: vBlockPrintCottonBedding,
    poster: pBlockPrintCottonBedding,
    title: "Hand-Block Printed Cotton Bedding Morning Drape Film",
    tag: "Drape & Texture Hook",
    metric: "Home & Living · 9:16 Brand Film",
    category: "Home & Living",
  },
  {
    src: vKutchAjrakhHandbag,
    poster: pKutchAjrakhHandbag,
    title: "Handcrafted Ajrakh Leather Handbag Heritage Craft Film",
    tag: "Block-Print & Craft Hook",
    metric: "Artisanal Fashion D2C · 9:16 Brand Film",
    category: "Fashion & Apparel",
  },
  {
    src: vKansaThaliSet,
    poster: pKansaThaliSet,
    title: "Pure Kansa Engraved Thali Set Chime Hook & Craft Ad",
    tag: "ASMR Chime + Spoken Hook",
    metric: "Artisanal Tableware · 9:16 Reels Ad",
    category: "Home & Living",
    story: true,
  },
  {
    src: vJewelry,
    poster: pJewelry,
    title: "Heritage Polki & Kundan Bridal Suite Palace Film",
    tag: "Exact Stone & Meenakari",
    metric: "Fine Jewellery · 9:16 Festive Spot",
    category: "Jewellery & Luxury",
  },
  {
    src: vChikankariMacro,
    poster: pChikankariMacro,
    title: "Chikankari Threadwork Macro Proof",
    tag: "Threadwork Detail",
    metric: "Fashion & Apparel · 9:16 Film",
    category: "Fashion & Apparel",
  },
  {
    src: vKurtaModel,
    poster: pKurtaModel,
    title: "Festive Maroon Kurta Studio Film",
    tag: "Festive Lookbook",
    metric: "Fashion & Apparel · 9:16 Film",
    category: "Fashion & Apparel",
  },
  {
    src: vPizza,
    poster: pPizza,
    title: "Wood-Fired Artisanal Pizza Oven-to-Table Spot",
    tag: "Oven-to-Table Story",
    metric: "QSR & Dining · 9:16 Tabletop Ad",
    category: "Food & Beverage",
  },
  {
    src: vPolo,
    poster: pPolo,
    title: "Piqué Cotton Polo Fit & Collar Structure Film",
    tag: "True-to-Sample Weave",
    metric: "Menswear D2C · 9:16 Lookbook Ad",
    category: "Fashion & Apparel",
  },
  {
    src: vCream,
    poster: pCream,
    title: "Barrier Repair Night Crème Pedestal Commercial",
    tag: "Product Detail",
    metric: "Clinical Skincare · 9:16 Product Film",
    category: "Skincare & Beauty",
  },
  {
    src: vAlley,
    poster: pAlley,
    title: "Heavyweight Streetwear Hoodie Urban Motion Ad",
    tag: "Natural Fabric Drape",
    metric: "Apparel Drop · 9:16 Reels Ad",
    category: "Fashion & Apparel",
  },
  {
    src: vStorefront,
    poster: pStorefront,
    title: "Flagship Showroom Launch Drone-to-Doorway Reveal",
    tag: "Storefront Reveal",
    metric: "Retail Flagship · 9:16 Location Ad",
    category: "Local Business & Storefront",
  },
  {
    src: vWatch,
    poster: pWatch,
    title: "Automatic Chronograph Brushed Steel & Dial Close-Up",
    tag: "Dial & Case Detail",
    metric: "Luxury Horology · 9:16 Product Spot",
    category: "Jewellery & Luxury",
  },
  {
    src: vOats,
    poster: pOats,
    title: "High-Protein Breakfast Oats Kitchen Prep Ad",
    tag: "Morning Routine",
    metric: "Food & Wellness · 9:16 Spot",
    category: "Food & Beverage",
    story: true,
  },
  {
    src: vWhey,
    poster: pWhey,
    title: "Gold Whey Isolate Gym Smoke Reveal",
    tag: "Training-Day Story",
    metric: "Food & Beverage · 9:16 Film",
    category: "Food & Beverage",
  },
  {
    src: iSkin,
    title: "Hydra-Glow Serum Natural Skin Finish Keyframe",
    tag: "Natural Skin Finish",
    metric: "Beauty Campaign Still",
    media: "image",
    category: "Skincare & Beauty",
  },
  {
    src: iJewellery,
    title: "Bridal Kundan & Pearl Choker Velvet Display Still",
    tag: "Stone-Setting Detail",
    metric: "Bridal Jewellery Still",
    media: "image",
    category: "Jewellery & Luxury",
  },
  {
    src: iBelieve,
    title: "Tailored Co-Ord Loungewear Editorial Still",
    tag: "Print & Fit Detail",
    metric: "Fashion Lookbook Still",
    media: "image",
    category: "Fashion & Apparel",
  },
];

export const CREATOR_STORIES = WORK.filter(({ story }) => story === true);

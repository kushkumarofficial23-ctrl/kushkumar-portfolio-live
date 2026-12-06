import vIceCream from "@/assets/0821.mp4";
import vAcne from "@/assets/0821_1.mp4";
import vLeaf from "@/assets/0821_2.mp4";
import vIntro from "@/assets/0821_3.mp4";
import vSoda from "@/assets/soda_ad.mp4";
import vCafe from "@/assets/cafe_ad_2.mp4";
import vDrink from "@/assets/smaple_ad.mp4";
import vJewelry from "@/assets/jewelry_palace.mp4";
import vPizza from "@/assets/chef_pizza.mp4";
import vPolo from "@/assets/polo_shirt.mp4";
import vCream from "@/assets/skincare_cream.mp4";
import vAlley from "@/assets/alley_fashion.mp4";
import vStorefront from "@/assets/storefront_aerial.mp4";
import vWatch from "@/assets/luxury_watch.mp4";
import iTshirt from "@/assets/premium_tshirt.png";
import iBelieve from "@/assets/believe_set.png";
import iSkin from "@/assets/skin_closeup.jpg";
import iJewellery from "@/assets/jewellery_bust.jpg";
import imgSkincare from "@/assets/work-skincare.jpg";
import imgFashion from "@/assets/work-fashion.jpg";
import imgBeverage from "@/assets/work-beverage.jpg";
import imgTech from "@/assets/work-tech.jpg";
import imgBeauty2 from "@/assets/work-beauty2.jpg";
import imgFood from "@/assets/work-food.jpg";
import vTea from "@/assets/tea_testimonial.mp4";
import vOats from "@/assets/oats_review.mp4";
import vKurtaWalk from "@/assets/kurta_heritage_walk.mp4";
import vChikankariHanger from "@/assets/chikankari_hanger.mp4";
import vChikankariMacro from "@/assets/chikankari_macro.mp4";
import vKurtaModel from "@/assets/kurta_model.mp4";
import vWhey from "@/assets/whey_gold_gym.mp4";
import vF1 from "@/assets/f1_hyperspeed_track.mp4";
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
  "Attar & Fragrance",
  "Local Business & Storefront",
  "Tech & Gadgets",
  "Home & Living",
  "Incense & Agarbatti",
  "Introduction",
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
    src: vAcne,
    title: "Clinical Acne Routine — Customer Story Ad",
    tag: "Problem-Solution Hook",
    metric: "Skincare D2C · 9:16 Reels Ad",
    category: "Skincare & Beauty",
  },
  {
    src: vLeaf,
    title: "Botanical Face Oil — Texture & Absorption Film",
    tag: "Sensory Texture Hook",
    metric: "Clean Beauty · 9:16 Brand Film",
    category: "Skincare & Beauty",
  },
  {
    src: vPolo,
    title: "Piqué Cotton Polo — Fit & Collar Structure Film",
    tag: "True-to-Sample Weave",
    metric: "Menswear D2C · 9:16 Lookbook Ad",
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
    src: vIceCream,
    title: "Artisanal Salted Caramel Gelato — 3s Craving Hook",
    tag: "ASMR Craving Hook",
    metric: "Gourmet Dessert · 9:16 Reels Ad",
    category: "Food & Beverage",
  },
  {
    src: vPizza,
    title: "Wood-Fired Artisanal Pizza — Oven-to-Table Spot",
    tag: "Oven-to-Table Story",
    metric: "QSR & Dining · 9:16 Tabletop Ad",
    category: "Food & Beverage",
  },
  {
    src: vSoda,
    title: "Craft Botanical Soda — Ice & Citrus Pour Ad",
    tag: "Visual Pattern Interrupt",
    metric: "Beverage D2C · 9:16 Reels Ad",
    category: "Food & Beverage",
  },
  {
    src: vCafe,
    title: "Specialty Coffee Roastery — Morning Pour-Over Reel",
    tag: "Morning Ritual",
    metric: "Hospitality · 9:16 Reels Spot",
    category: "Food & Beverage",
  },
  {
    src: vDrink,
    title: "Berry Collagen Wellness Drink — Creator Taste-Test Ad",
    tag: "Spoken Hook + Product Proof",
    metric: "Wellness D2C · 9:16 Conversion Ad",
    category: "Food & Beverage",
  },
  {
    src: vIntro,
    title: "D2C Founder Story — Direct-to-Camera Brand Manifesto",
    tag: "Founder Story",
    metric: "Brand Launch · 9:16 Story Spot",
    category: "Introduction",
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
    title: "Heavyweight 240 GSM Streetwear Tee — Urban Motion Ad",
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
    src: iTshirt,
    title: "Supima Cotton Essentials — Ribbed Collar & GSM Still",
    tag: "Stitch-Level Detail",
    metric: "Apparel Keyframe",
    media: "image",
    category: "Fashion & Apparel",
  },
  {
    src: iBelieve,
    title: "Believe Co-Ord Loungewear — Multi-Angle Lookbook",
    tag: "Print & Fit Detail",
    metric: "Fashion Lookbook Still",
    media: "image",
    category: "Fashion & Apparel",
  },
  {
    src: imgSkincare,
    title: "Botanical Apothecary Dropper — Amber Glass Still",
    tag: "Amber Glass Detail",
    metric: "Skincare Campaign Still",
    media: "image",
    category: "Skincare & Beauty",
  },
  {
    src: imgBeauty2,
    title: "Saffron & Kumkumadi Elixir — Golden Hour Campaign Still",
    tag: "Warm Daylight Portrait",
    metric: "Ayurvedic Beauty Still",
    media: "image",
    category: "Skincare & Beauty",
  },
  {
    src: imgFashion,
    title: "Contemporary Menswear — Outdoor Editorial Still",
    tag: "Outdoor Editorial",
    metric: "Apparel Campaign Still",
    media: "image",
    category: "Fashion & Apparel",
  },
  {
    src: imgBeverage,
    title: "Sparkling Fruit Tonic — High-Speed Condensation Still",
    tag: "Label & Condensation",
    metric: "Beverage Hero Still",
    media: "image",
    category: "Food & Beverage",
  },
  {
    src: imgFood,
    title: "Gourmet Dessert Plating — Texture & Glaze Hero Still",
    tag: "Dessert Plating",
    metric: "Food & Beverage Campaign Still",
    media: "image",
    category: "Food & Beverage",
  },
  {
    src: imgTech,
    title: "Matte-Black Audio Hardware — Industrial Design Still",
    tag: "Industrial Design Detail",
    metric: "Consumer Tech Still",
    media: "image",
    category: "Tech & Gadgets",
  },
  {
    src: vTea,
    title: "Heritage Assam Tea — Morning Cup & Aroma Story Ad",
    tag: "Household Story Hook",
    metric: "FMCG & Beverage · 9:16 Reels Ad",
    category: "Food & Beverage",
  },
  {
    src: vOats,
    title: "High-Protein Breakfast Oats — Kitchen Prep Ad",
    tag: "Morning Routine",
    metric: "Food & Wellness · 9:16 Spot",
    category: "Food & Beverage",
  },
  {
    src: vKurtaWalk,
    title: "Heritage Festive Kurta Walk",
    tag: "Festive Motion",
    metric: "Fashion & Apparel · 9:16 Film",
    category: "Fashion & Apparel",
  },
  {
    src: vChikankariHanger,
    title: "Lucknowi Chikankari Drape Reveal",
    tag: "Embroidery & Drape",
    metric: "Fashion & Apparel · 9:16 Film",
    category: "Fashion & Apparel",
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
    src: vWhey,
    title: "Gold Whey Isolate — Gym Smoke Reveal",
    tag: "Training-Day Story",
    metric: "Food & Beverage · 9:16 Film",
    category: "Food & Beverage",
  },
  {
    src: vF1,
    title: "Night Circuit Motorsport Commercial",
    tag: "Night Circuit",
    metric: "Local Business & Storefront · 9:16 Film",
    category: "Local Business & Storefront",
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

export const CREATOR_STORIES = WORK.filter(
  ({ category, title, story }) =>
    story === true ||
    category === "Introduction" ||
    /story ad|taste-test ad|morning cup|kitchen prep/i.test(title),
);

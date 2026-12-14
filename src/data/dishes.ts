import type { CategoryKey, CustomKey, Dish, OptionGroup } from "@/types";
import { photoOf } from "./images";

interface Extra {
  img?: number | null;
  best?: boolean;
  spicy?: 1 | 2 | 3;
  custom?: CustomKey;
}

const dish = (
  cat: CategoryKey,
  id: string,
  name: string,
  price: number,
  veg: boolean,
  section: string,
  desc: string,
  { img = 0, best, spicy, custom }: Extra = {}
): Dish => ({
  id,
  name,
  desc,
  price,
  veg,
  cat,
  section,
  photo: img === null ? undefined : photoOf(cat, img),
  bestseller: best,
  spicy,
  custom,
});

/** The master dish list. Each restaurant serves the dishes of its categories, priced by its own factor. */
export const dishes: Dish[] = [
  // Biryani
  dish("biryani", "hyderabadi-dum-biryani", "Hyderabadi Dum Biryani", 289, false, "Biryani", "Dum pe pakki, kesar wali. Raita ke bina bhi chalega, par kyun chalaana?", { img: 0, best: true, spicy: 2, custom: "biryani" }),
  dish("biryani", "awadhi-biryani", "Awadhi Murgh Biryani", 319, false, "Biryani", "Halki aanch, nafees khushboo. Tehzeeb seedha plate mein.", { img: 1, custom: "biryani" }),
  dish("biryani", "subz-handi-biryani", "Subz Handi Biryani", 229, true, "Biryani", "Sabziyan, kesar aur poora drama. Veg hai, par dabdaba non-veg wala.", { img: 2, custom: "biryani" }),
  dish("biryani", "paneer-tikka-biryani", "Paneer Tikka Biryani", 259, true, "Biryani", "Angaare pe sekka paneer, chawal ke upar taj ki tarah.", { img: 1, spicy: 1, custom: "biryani" }),
  dish("biryani", "burani-raita", "Burani Raita", 49, true, "Sides", "Thanda, lahsuni, zaroori.", { img: null }),
  dish("biryani", "mirchi-ka-salan", "Mirchi ka Salan", 59, true, "Sides", "Teekha-khatta, biryani ka sabse purana yaar.", { img: null, spicy: 2 }),

  // Pizza
  dish("pizza", "margherita-classic", "Margherita Classic", 249, true, "Pizza", "Tamatar, tulsi, mozzarella. Seedha-saada, par dil jeet leta hai.", { img: 0, best: true, custom: "pizza" }),
  dish("pizza", "paneer-tikka-pizza", "Paneer Tikka Pizza", 329, true, "Pizza", "Desi tadka, Italian base. Dono taraf se jeet.", { img: 1, spicy: 1, custom: "pizza" }),
  dish("pizza", "tandoori-murgh-pizza", "Tandoori Murgh Pizza", 369, false, "Pizza", "Tandoori chicken ke tukde, pyaaz, aur extra cheese ka bawaal.", { img: 2, spicy: 2, custom: "pizza" }),
  dish("pizza", "farmhouse-feast", "Farmhouse Feast", 349, true, "Pizza", "Capsicum, mushroom, makka, olives. Poori sabzi mandi ek slice mein.", { img: 3, custom: "pizza" }),
  dish("pizza", "cheesy-garlic-bread", "Cheesy Garlic Bread", 149, true, "Sides", "Makkhan, lahsun, cheese. Bas.", { img: null }),

  // Pasta
  dish("pasta", "penne-arrabbiata", "Penne Arrabbiata", 219, true, "Pasta", "Laal mirch aur tamatar ka gussa, plate mein thanda hota hua.", { img: 0, spicy: 2 }),
  dish("pasta", "creamy-alfredo-penne", "Creamy Alfredo Penne", 249, true, "Pasta", "Malai, parmesan aur lahsun. Kambal jaisa comfort.", { img: 1, best: true }),
  dish("pasta", "chicken-pink-sauce-pasta", "Chicken Pink Sauce Pasta", 279, false, "Pasta", "Na laal, na safed. Gulabi sauce, mast chicken.", { img: 2 }),

  // Thali
  dish("thali", "maharaja-veg-thali", "Maharaja Veg Thali", 299, true, "Thali", "Do sabzi, dal, paneer, chawal, roti, papad, meetha. Pet bhi bhare, dil bhi.", { img: 0, best: true, custom: "meal" }),
  dish("thali", "dal-baati-thali", "Dal Baati Churma Thali", 329, true, "Thali", "Ghee mein dooba baati, panchmel dal, aur churma ka aakhri ghoont.", { img: 1, custom: "meal" }),
  dish("thali", "gujarati-thali", "Gujarati Full Thali", 349, true, "Thali", "Meethi dal, kadhi, khichdi, dhokla. Thoda meetha, bahut pyaar.", { img: 2, custom: "meal" }),
  dish("thali", "murgh-masala-thali", "Murgh Masala Thali", 369, false, "Thali", "Chicken curry, jeera rice, roti, salad. Ravivaar ka poora mood.", { img: 3, spicy: 2, custom: "meal" }),
  dish("thali", "mini-tiffin-thali", "Mini Tiffin Thali", 189, true, "Thali", "Office ke liye. Ek sabzi, dal, 3 roti, chawal.", { img: 0 }),

  // Kebabs
  dish("kebab", "galouti-kebab", "Galouti Kebab (4 pc)", 339, false, "Kebabs", "Muh mein rakhte hi pighle. Nawabon ke daant nahi the, yaad hai?", { img: 0, best: true, spicy: 1 }),
  dish("kebab", "mutton-seekh-kebab", "Mutton Seekh Kebab", 359, false, "Kebabs", "Koyle ki aanch, kuti hui mirch. Pudina chutney zaroor.", { img: 1, spicy: 2 }),
  dish("kebab", "chicken-malai-tikka", "Chicken Malai Tikka", 299, false, "Kebabs", "Malai, kaju, elaichi. Naram itna ki sharam aa jaye.", { img: 2 }),
  dish("kebab", "paneer-tikka-angara", "Paneer Tikka Angara", 279, true, "Kebabs", "Angeethi pe sika, thoda jala, bahut swaadisht.", { img: 4, best: true, spicy: 1 }),
  dish("kebab", "hara-bhara-kebab", "Hara Bhara Kebab", 229, true, "Kebabs", "Palak, matar aur hari mirch. Sehat bhi, swaad bhi.", { img: 5 }),

  // Momos
  dish("momos", "veg-steamed-momos", "Veg Steamed Momos", 129, true, "Momos", "Gobhi, gajar, adrak. Bhaap mein pakke, laal chutney ke saath.", { img: 0, custom: "momos" }),
  dish("momos", "chicken-fried-momos", "Chicken Fried Momos", 169, false, "Momos", "Kurkure bahar se, juicy andar se. Ek plate kabhi kaafi nahi hoti.", { img: 3, best: true, spicy: 1, custom: "momos" }),
  dish("momos", "tandoori-momos", "Tandoori Momos", 189, false, "Momos", "Momo bhi tandoor gaya. Wapas aaya hero ban ke.", { img: 1, spicy: 2, custom: "momos" }),
  dish("momos", "paneer-cheese-momos", "Paneer Cheese Momos", 159, true, "Momos", "Cheese ka pighla hua flood, paneer ka crumble.", { img: 2, custom: "momos" }),

  // Chaat & snacks
  dish("chaat", "pani-puri", "Pani Puri (6 pc)", 69, true, "Chaat", "Teekha, meetha, khatta. Chhe golgappe, ek bhi bachna nahi chahiye.", { img: 1, best: true }),
  dish("chaat", "dahi-papdi-chaat", "Dahi Papdi Chaat", 99, true, "Chaat", "Papdi, dahi, imli. Ek chamach mein poora mela.", { img: 0 }),
  dish("chaat", "aloo-tikki-chaat", "Aloo Tikki Chaat", 109, true, "Chaat", "Garam tikki, thandi dahi, upar se sev ki baarish.", { img: 2, spicy: 1 }),
  dish("chaat", "punjabi-samosa", "Punjabi Samosa (2 pc)", 59, true, "Chaat", "Moti parat, masaledar aloo. Chutney ke bina adhoora.", { img: 4 }),
  dish("chaat", "mumbai-vada-pav", "Mumbai Vada Pav", 49, true, "Chaat", "Pav, vada, lehsun chutney. Mumbai ka dil, ₹49 mein.", { img: 5, best: true, spicy: 2 }),
  dish("chaat", "dabeli", "Kutchi Dabeli", 69, true, "Chaat", "Masala bhara pav, anaar aur sev. Gujarat ka chhota sa tohfa.", { img: 6 }),

  // Desserts
  dish("dessert", "gulab-jamun", "Gulab Jamun (2 pc)", 89, true, "Meetha", "Garam, chaashni mein dooba. Doosra khane ka koi bahana nahi chahiye.", { img: 0, best: true, custom: "dessert" }),
  dish("dessert", "jamun-rabri", "Gulab Jamun with Rabri", 129, true, "Meetha", "Jamun ko mila ek saathi, naam hai rabri.", { img: 1, custom: "dessert" }),
  dish("dessert", "kesar-pista-sundae", "Kesar Pista Sundae", 159, true, "Meetha", "Kesar ice cream, pista crumble, thoda sa shahi andaaz.", { img: 4, custom: "dessert" }),
  dish("dessert", "brownie-sundae", "Brownie Sundae", 179, true, "Meetha", "Garam brownie, thanda ice cream. Ye rishta kya kehlata hai?", { img: 5, best: true, custom: "dessert" }),
  dish("dessert", "berry-banana-split", "Berry Banana Split", 169, true, "Meetha", "Strawberry, kela, whipped cream. Guilt wahan, jahan chhodo.", { img: 6, custom: "dessert" }),

  // Dosa
  dish("dosa", "mysore-masala-dosa", "Mysore Masala Dosa", 149, true, "Dosa", "Laal chutney ki parat, andar aloo. Kadak kinara, naram dil.", { img: 0, best: true, spicy: 1 }),
  dish("dosa", "paper-plain-dosa", "Paper Plain Dosa", 119, true, "Dosa", "Itna patla ki roshni guzar jaye. Sambar ke saath mast.", { img: 1 }),
  dish("dosa", "podi-cheese-dosa", "Podi Cheese Dosa", 169, true, "Dosa", "Gunpowder podi aur cheese. South meets sab kuch.", { img: 2, spicy: 2 }),
  dish("dosa", "idli-sambar", "Idli Sambar (3 pc)", 99, true, "Sides", "Roothe hue din ko manane ka sabse naram tareeka.", { img: null }),

  // Curry & naan
  dish("curry", "butter-chicken", "Butter Chicken", 349, false, "Curry", "Makhni gravy, kasuri methi. Naan ke bina rishta adhoora.", { img: 0, best: true, custom: "meal" }),
  dish("curry", "dhaba-chicken-curry", "Dhaba Chicken Curry", 319, false, "Curry", "Ghar ka nahi, dhaabe ka swaad. Tel upar tairta hua, jaisa hona chahiye.", { img: 3, spicy: 3, custom: "meal" }),
  dish("curry", "paneer-butter-masala", "Paneer Butter Masala", 289, true, "Curry", "Naram paneer, makhan jaisi gravy. Veg walon ka sabse bada gift.", { img: 6, best: true, custom: "meal" }),
  dish("curry", "dal-makhani", "Dal Makhani", 249, true, "Curry", "Raat bhar dhimi aanch pe pakti hui. Sabr ka meetha phal.", { img: 5, custom: "meal" }),
  dish("curry", "dal-tadka", "Dal Tadka", 189, true, "Curry", "Ghee ka tadka, lahsun, hari mirch. Ghar yaad aa jaye.", { img: 4, custom: "meal" }),
  dish("curry", "butter-naan", "Butter Naan", 55, true, "Breads", "Tandoor se seedha, makhan ke saath.", { img: 2 }),

  // Burgers
  dish("burger", "aloo-tikki-burger", "Aloo Tikki Burger", 119, true, "Burgers", "Desi tikki, hara chutney, ek chamchamata bun.", { img: 0, best: true, custom: "burger" }),
  dish("burger", "crunchy-chicken-burger", "Crunchy Chicken Burger", 179, false, "Burgers", "Kadak chicken, creamy mayo. Do haath se pakdo.", { img: 1, custom: "burger" }),
  dish("burger", "double-cheese-burger", "Double Cheese Burger", 199, false, "Burgers", "Double patty, double cheese, double khushi.", { img: 2, custom: "burger" }),
  dish("burger", "peri-peri-fries", "Peri Peri Fries", 99, true, "Sides", "Kurkure, teekhe, aur plate se jaldi gayab.", { img: 0 }),

  // Rolls
  dish("roll", "paneer-tikka-kathi-roll", "Paneer Tikka Kathi Roll", 149, true, "Rolls", "Parantha, paneer, pyaaz, pudina. Ek haath mein poora khana.", { img: 0, best: true }),
  dish("roll", "chicken-egg-roll", "Chicken Egg Roll", 169, false, "Rolls", "Kolkata style: anda parantha lapeta hua chicken ke saath.", { img: 1, custom: "roll", spicy: 1 }),
  dish("roll", "veggie-crunch-wrap", "Veggie Crunch Wrap", 139, true, "Rolls", "Rangeen sabziyan, crunchy sev, spicy mayo.", { img: 2, custom: "roll" }),
  dish("roll", "mutton-seekh-roll", "Mutton Seekh Roll", 199, false, "Rolls", "Seekh kebab ko mila ek parantha. Dono khush.", { img: 1, spicy: 2, custom: "roll" }),

  // Chai
  dish("chai", "adrak-masala-chai", "Adrak Masala Chai", 49, true, "Chai", "Adrak, elaichi, thoda sa pyaar. Subah ka pehla vaada.", { img: 0, best: true, custom: "drink" }),
  dish("chai", "kulhad-chai", "Kulhad Chai", 59, true, "Chai", "Mitti ki khushboo, garam ghoont. Kulhad bhi saath le jao.", { img: 2, custom: "drink" }),
  dish("chai", "cutting-chai", "Cutting Chai (2 glass)", 39, true, "Chai", "Aadhi chai, poori yaari.", { img: 1 }),
  dish("chai", "bun-maska", "Bun Maska", 59, true, "Snacks", "Naram bun, makhan ki moti parat. Chai ka vafadaar saathi.", { img: null }),

  // Noodles
  dish("noodles", "veg-hakka-noodles", "Veg Hakka Noodles", 179, true, "Noodles", "Wok ki aanch, soy sauce, kadak sabziyan. Thele wala swaad.", { img: 0, best: true, spicy: 1 }),
  dish("noodles", "chicken-schezwan-noodles", "Chicken Schezwan Noodles", 219, false, "Noodles", "Schezwan sauce, chicken, aur thodi si hosh udaane wali teekhi.", { img: 1, spicy: 3 }),
  dish("noodles", "chilli-garlic-noodles", "Chilli Garlic Noodles", 189, true, "Noodles", "Lahsun ka tadka, laal mirch ki chamak.", { img: 2, spicy: 2 }),
  dish("noodles", "veg-manchurian", "Veg Manchurian", 169, true, "Sides", "Gobhi ke golay, gravy mein tairte hue. Noodles ke saath jodi.", { img: null }),

  // Lassi & shakes
  dish("lassi", "mango-lassi", "Mango Lassi", 119, true, "Lassi", "Aam, dahi, thodi cheeni. Garmi ka sabse mazedaar jawab.", { img: 0, best: true, custom: "drink" }),
  dish("lassi", "meethi-lassi", "Meethi Lassi", 99, true, "Lassi", "Malai ki parat wali, kulhad jaisi purani.", { img: 1, custom: "drink" }),
  dish("lassi", "mango-thick-shake", "Mango Thick Shake", 139, true, "Shakes", "Itna gaadha ki straw bhi sochne lage.", { img: 2, custom: "drink" }),
  dish("lassi", "masala-chaas", "Masala Chaas", 59, true, "Lassi", "Jeera, pudina, kala namak. Bhaari khane ke baad ka best friend.", { img: null }),

  // Chole bhature
  dish("chole", "chole-bhature", "Chole Bhature", 169, true, "Chole", "Phoole hue bhature, masaledar chole, aur achar ki phaank.", { img: 0, best: true, custom: "meal" }),
  dish("chole", "amritsari-chole-kulcha", "Amritsari Chole Kulcha", 159, true, "Chole", "Pyaaz ki stuffing wala kulcha, chole ki garam bowl.", { img: 1, custom: "meal" }),
  dish("chole", "chole-chawal-bowl", "Chole Chawal Bowl", 149, true, "Chole", "Rajma-chawal ka bhai, ek bowl mein poora sukoon.", { img: 2 }),
];

const portion = (large: number): OptionGroup => ({
  id: "size",
  name: "Portion",
  type: "single",
  required: true,
  options: [
    { id: "regular", name: "Regular", price: 0 },
    { id: "large", name: "Large", price: large },
  ],
});

export const optionPresets: Record<CustomKey, OptionGroup[]> = {
  biryani: [
    portion(110),
    {
      id: "extras",
      name: "Add-ons",
      type: "multi",
      options: [
        { id: "raita", name: "Extra raita", price: 30 },
        { id: "salan", name: "Mirchi ka salan", price: 40 },
        { id: "egg", name: "Boiled egg", price: 20 },
      ],
    },
  ],
  pizza: [
    {
      id: "size",
      name: "Size",
      type: "single",
      required: true,
      options: [
        { id: "regular", name: 'Regular 7"', price: 0 },
        { id: "medium", name: 'Medium 9"', price: 120 },
        { id: "large", name: 'Large 12"', price: 260 },
      ],
    },
    {
      id: "extras",
      name: "Add-ons",
      type: "multi",
      options: [
        { id: "cheese", name: "Extra cheese", price: 50 },
        { id: "jalapeno", name: "Jalapeños", price: 30 },
        { id: "olives", name: "Black olives", price: 30 },
        { id: "mushroom", name: "Mushrooms", price: 40 },
      ],
    },
  ],
  meal: [
    {
      id: "extras",
      name: "Add-ons",
      type: "multi",
      options: [
        { id: "roti", name: "Extra roti", price: 15 },
        { id: "papad", name: "Masala papad", price: 20 },
        { id: "rice", name: "Jeera rice", price: 70 },
        { id: "salad", name: "Laccha pyaaz", price: 25 },
      ],
    },
  ],
  momos: [
    {
      id: "size",
      name: "Pieces",
      type: "single",
      required: true,
      options: [
        { id: "six", name: "6 pieces", price: 0 },
        { id: "ten", name: "10 pieces", price: 70 },
      ],
    },
    {
      id: "extras",
      name: "Dips",
      type: "multi",
      options: [
        { id: "mayo", name: "Extra mayo dip", price: 15 },
        { id: "schezwan", name: "Schezwan dip", price: 20 },
      ],
    },
  ],
  drink: [
    {
      id: "size",
      name: "Size",
      type: "single",
      required: true,
      options: [
        { id: "regular", name: "Regular", price: 0 },
        { id: "large", name: "Large", price: 40 },
      ],
    },
  ],
  dessert: [
    {
      id: "extras",
      name: "Add-ons",
      type: "multi",
      options: [
        { id: "rabri", name: "Extra rabri", price: 40 },
        { id: "scoop", name: "Vanilla scoop", price: 30 },
        { id: "nuts", name: "Dry fruit crunch", price: 25 },
      ],
    },
  ],
  roll: [
    {
      id: "extras",
      name: "Add-ons",
      type: "multi",
      options: [
        { id: "egg", name: "Extra egg", price: 15 },
        { id: "cheese", name: "Cheese slice", price: 20 },
        { id: "filling", name: "Double filling", price: 45 },
      ],
    },
  ],
  burger: [
    {
      id: "extras",
      name: "Add-ons",
      type: "multi",
      options: [
        { id: "cheese", name: "Cheese slice", price: 20 },
        { id: "patty", name: "Extra patty", price: 50 },
        { id: "jalapeno", name: "Jalapeños", price: 15 },
      ],
    },
  ],
};

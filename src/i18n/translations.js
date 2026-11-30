import useAppStore from "store/useAppStore";

// ─── Food & Ingredient Name Dictionary (EN <-> VI) ─────────────────────────
const FOOD_NAME_VI = {
  // Pantry items
  "Chicken Breast": "Ức gà phi lê",
  "Cherry Tomatoes": "Cà chua bi",
  "Heavy Cream": "Kem tươi (Heavy Cream)",
  "Parmesan Cheese": "Phô mai Parmesan",
  Spaghetti: "Mì Ý Spaghetti",
  "Olive Oil": "Dầu ô liu",
  Garlic: "Tỏi ta",
  Spinach: "Rau chân vịt (Cải bó xôi)",
  Eggs: "Trứng gà tươi",
  "Basmati Rice": "Gạo thơm Basmati",
  Butter: "Bơ lạt",
  Lemon: "Chanh vàng",
  "Orange Juice": "Nước cam ép",
  "Cheddar Cheese": "Phô mai Cheddar",
  "Whole Milk": "Sữa tươi nguyên kem",

  // Common Ingredients in Recipe Generator
  Chicken: "Thịt gà",
  Beef: "Thịt bò",
  Pork: "Thịt heo",
  Fish: "Cá tươi",
  Milk: "Sữa tươi",
  Cheese: "Phô mai",
  Onion: "Hành tây",
  Tomato: "Cà chua",
  Potato: "Khoai tây",
  Carrot: "Cà rốt",
  "Bell Pepper": "Ớt chuông",
  Rice: "Gạo / Cơm",
  Pasta: "Mì ống (Pasta)",
  Bread: "Bánh mì",
  Flour: "Bột mì",
  Salt: "Muối biển",
  Pepper: "Hạt tiêu",
  Avocado: "Quả bơ",
  Broccoli: "Bông cải xanh",
  Mushrooms: "Nấm tươi",
  Ginger: "Gừng tươi",
  Herbs: "Rau thơm",
  Honey: "Mật ong",
  "Fish Sauce": "Nước mắm",
  Tofu: "Đậu phụ",
  "Morning Glory": "Rau muống",
  Lemongrass: "Sả cây",
  Shrimp: "Tôm tươi",
  "Pork Belly": "Thịt ba chỉ",
  "Rice Noodles": "Bún / Bánh phở",
  "Soy Sauce": "Nước tương",
  "Green Onion": "Hành lá",
  Coriander: "Rau mùi (Ngò rí)",
  Chili: "Ớt tươi",

  // Recipe ingredient phrases (lowercase / mixed)
  "chicken breasts": "ức gà phi lê",
  "heavy cream": "kem tươi (heavy cream)",
  "cherry tomatoes, halved": "cà chua bi, bổ đôi",
  "fresh spinach": "rau chân vịt tươi",
  "garlic, minced": "tỏi băm nhỏ",
  "parmesan cheese, grated": "phô mai Parmesan bào",
  "olive oil": "dầu ô liu",
  "sun-dried tomatoes": "cà chua sấy khô",
  "Italian seasoning": "gia vị thảo mộc Ý",
  "Salt and pepper to taste": "Muối và hạt tiêu vừa ăn",
  shrimp: "tôm tươi bóc vỏ",
  avocado: "quả bơ chín",
  "corn tortillas": "vỏ bánh tortilla ngô",
  lime: "chanh xanh",
  salmon: "cá hồi phi lê",
  lemon: "chanh vàng",
  dill: "thì là tươi",
  "morning glory": "rau muống tươi",
  "pork belly": "thịt ba chỉ",
  "firm tofu": "đậu phụ trắng",
};

// Reverse map VI -> EN for bidirectional lookups
const FOOD_NAME_EN = Object.entries(FOOD_NAME_VI).reduce((acc, [en, vi]) => {
  acc[vi.toLowerCase()] = en;
  acc[en.toLowerCase()] = en;
  return acc;
}, {});

const FOOD_NAME_VI_LOWER = Object.entries(FOOD_NAME_VI).reduce(
  (acc, [en, vi]) => {
    acc[en.toLowerCase()] = vi;
    acc[vi.toLowerCase()] = vi;
    return acc;
  },
  {}
);

// ─── Recipe & Dish Name Dictionary ──────────────────────────────────────────
const RECIPE_NAME_VI = {
  "Creamy Tuscan Chicken": "Gà Sốt Kem Thảo Mộc Tuscan",
  "Avocado Shrimp Tacos": "Bánh Tacos Tôm & Bơ Tươi",
  "Lemon Herb Salmon": "Cá Hồi Áp Chảo Chanh Thảo Mộc",
  "Vegetable Stir-Fry": "Rau Củ Xào Đậu Phụ Thanh Đạm",
  "Mushroom Pasta": "Mì Ý Nấm Sốt Bơ Tỏi",
  "Vietnamese Family Dinner (Bữa tối gia đình)": "Mâm Cơm Tối Gia Đình Việt",
  "Steamed Jasmine Rice (Cơm trắng)": "Cơm trắng gạo tám thơm",
  "Morning Glory Soup (Canh rau muống)": "Canh rau muống thanh mát",
  "Braised Pork Belly (Thịt kho tàu)": "Thịt kho tàu nước dừa",
  "Garlic Bread": "Bánh mì nướng bơ tỏi",
  "Beef Pho (Phở bò)": "Phở bò truyền thống",
  "Sour Fish Soup (Canh chua cá)": "Canh chua cá miền Nam",
  "Chicken Pho (Phở gà)": "Phở gà thanh ngọt",
  "Braised Fish (Cá kho tộ)": "Cá kho tộ đậm đà",
  "Stir-fried Morning Glory (Rau muống xào)": "Rau muống xào tỏi",
  "Stir-fried Tofu (Đậu phụ sốt cà)": "Đậu phụ sốt cà chua",
};

const RECIPE_NAME_EN = {
  "Gà Sốt Kem Thảo Mộc Tuscan": "Creamy Tuscan Chicken",
  "Bánh Tacos Tôm & Bơ Tươi": "Avocado Shrimp Tacos",
  "Cá Hồi Áp Chảo Chanh Thảo Mộc": "Lemon Herb Salmon",
  "Rau Củ Xào Đậu Phụ Thanh Đạm": "Vegetable Stir-Fry",
  "Mì Ý Nấm Sốt Bơ Tỏi": "Mushroom Pasta",
  "Mâm Cơm Tối Gia Đình Việt": "Vietnamese Family Dinner",
  "Cơm trắng gạo tám thơm": "Steamed Jasmine Rice (Cơm trắng)",
  "Canh rau muống thanh mát": "Morning Glory Soup (Canh rau muống)",
  "Thịt kho tàu nước dừa": "Braised Pork Belly (Thịt kho tàu)",
  "Bánh mì nướng bơ tỏi": "Garlic Bread",
  "Phở bò truyền thống": "Beef Pho (Phở bò)",
  "Canh chua cá miền Nam": "Sour Fish Soup (Canh chua cá)",
  "Phở gà thanh ngọt": "Chicken Pho (Phở gà)",
  "Cá kho tộ đậm đà": "Braised Fish (Cá kho tộ)",
  "Rau muống xào tỏi": "Stir-fried Morning Glory (Rau muống xào)",
  "Đậu phụ sốt cà chua": "Stir-fried Tofu (Đậu phụ sốt cà)",
};

const RECIPE_NOTES_VI = {
  "Family favourite. Add extra spinach for more greens.":
    "Món yêu thích của cả nhà. Có thể thêm rau chân vịt để tăng chất xơ xanh.",
  "Great for summer. Use corn tortillas for GF option.":
    "Rất hợp cho ngày hè thanh mát. Dùng vỏ bánh ngô nếu muốn không chứa gluten.",
  "Best with asparagus on the side.":
    "Ngon nhất khi dùng kèm măng tây áp chảo.",
  "A balanced Vietnamese family meal":
    "Mâm cơm gia đình Việt cân bằng dinh dưỡng, thanh lành",
};

const RECIPE_STEPS_VI = {
  "Season chicken breasts with salt, pepper, and Italian seasoning on both sides.":
    "Ướp đều hai mặt ức gà với muối, hạt tiêu và lá thảo mộc Ý.",
  "Heat olive oil in a large skillet over medium-high heat. Sear chicken for 5–6 min per side until golden brown. Remove and set aside.":
    "Đun nóng dầu ô liu trên chảo lớn ở lửa vừa. Áp chảo gà 5–6 phút mỗi mặt đến khi vàng đều, gắp ra đĩa.",
  "Heat olive oil in a large skillet over medium-high heat. Sear chicken for 5–6 minutes per side until golden brown. Remove and set aside.":
    "Đun nóng dầu ô liu trên chảo lớn ở lửa vừa. Áp chảo gà 5–6 phút mỗi mặt đến khi vàng đều, gắp ra đĩa.",
  "In the same pan, sauté garlic for 30 seconds until fragrant.":
    "Trên cùng chảo đó, phi thơm tỏi băm trong khoảng 30 giây.",
  "Add sun-dried tomatoes and cherry tomatoes. Cook for 2 minutes.":
    "Cho cà chua sấy và cà chua bi vào đảo nhẹ trong 2 phút.",
  "Pour in heavy cream and bring to a gentle simmer.":
    "Rưới kem tươi vào chảo và đun sôi lăn tăn ở lửa nhỏ.",
  "Add parmesan cheese and stir until melted and sauce thickens slightly.":
    "Thêm phô mai Parmesan bào, khuấy đều đến khi tan chảy và sốt sánh nhẹ.",
  "Add fresh spinach and stir until wilted (about 1 minute).":
    "Cho rau chân vịt tươi vào đảo khoảng 1 phút đến khi rau vừa chín mềm.",
  "Return chicken to the pan, spoon sauce over it. Simmer for 3–4 minutes until chicken is cooked through.":
    "Đặt lại ức gà vào chảo, rưới đều nước sốt lên trên và đun nhỏ lửa 3–4 phút cho thấm vị.",
  "Serve over pasta, rice, or with crusty bread.":
    "Thưởng thức nóng kèm mì Ý, cơm trắng hoặc bánh mì giòn.",
  "Boil water": "Đun sôi nước lọc với một chút muối.",
  "Add morning glory": "Cho rau muống đã nhặt rửa sạch vào luộc chín tới.",
  "Season with fish sauce": "Nêm nước mắm ngon và vắt thêm chút chanh khi dùng.",
  "Caramelize sugar": "Thắng đường tạo màu nước hàng cánh gián đẹp mắt.",
  "Brown pork": "Cho thịt ba chỉ vào đảo săn cùng hành tỏi.",
  "Add coconut juice": "Thêm nước dừa tươi ngập mặt thịt.",
  Simmer: "Kho nhỏ lửa đến khi thịt mềm rục, thấm vị đậm đà.",
  "Fry tofu": "Cắt đậu phụ thành miếng vừa ăn, áp chảo vàng đều các mặt.",
  "Make sauce": "Phi hành và xào cà chua chín mềm tạo sốt sánh đỏ.",
  Combine: "Cho đậu phụ vào rim nhẹ cùng sốt cà chua và rắc hành lá.",
};

const TAG_VI = {
  Italian: "Món Ý",
  "High Protein": "Giàu đạm",
  Creamy: "Sốt kem",
  "Gluten-Free option": "Không Gluten",
  Mexican: "Món Mexico",
  Seafood: "Hải sản",
  Fresh: "Tươi mát",
  Keto: "Keto",
  Healthy: "Lành mạnh",
  Vietnamese: "Món Việt",
  Soup: "Món canh",
  Pork: "Thịt heo",
  Vegetarian: "Món chay",
};

const CATEGORY_VI = {
  All: "Tất cả",
  Proteins: "Đạm & Thịt cá",
  Vegetables: "Rau củ",
  Fruits: "Trái cây",
  Dairy: "Sữa & Phô mai",
  Grains: "Ngũ cốc & Tinh bột",
  "Oils & Condiments": "Dầu & Gia vị lỏng",
  Spices: "Gia vị khô",
  Other: "Khác",
};

const UNIT_VI = {
  g: "g",
  kg: "kg",
  ml: "ml",
  L: "lít",
  pieces: "miếng/quả",
  cups: "cốc",
  cup: "cốc",
  tbsp: "muỗng canh",
  tsp: "muỗng cà phê",
  bulb: "củ",
  bunch: "bó",
  can: "lon",
  box: "hộp",
  fillets: "miếng phi lê",
  blocks: "bìa",
  cloves: "tép",
  serving: "khẩu phần",
};

const DIFFICULTY_VI = {
  Easy: "Dễ",
  Medium: "Trung bình",
  Hard: "Khó",
};

const SOURCE_VI = {
  "AI Generated": "Tạo bởi AI",
  Manual: "Tự thêm",
};

const MEAL_TYPE_VI = {
  Breakfast: "Bữa sáng",
  Lunch: "Bữa trưa",
  Dinner: "Bữa tối",
  Snack: "Bữa phụ",
};

const DAY_VI = {
  Mon: "Thứ 2",
  Tue: "Thứ 3",
  Wed: "Thứ 4",
  Thu: "Thứ 5",
  Fri: "Thứ 6",
  Sat: "Thứ 7",
  Sun: "Chủ nhật",
};

const UTENSIL_VI = {
  "Stove Top": "Bếp nấu",
  Oven: "Lò nướng",
  Microwave: "Lò vi sóng",
  "Air Fryer": "Nồi chiên không dầu",
  "Sous Vide Machine": "Máy Sous Vide",
  Blender: "Máy xay sinh tố",
  "Food Processor": "Máy xay thực phẩm",
  BBQ: "Bếp nướng BBQ",
  "Slow Cooker": "Nồi hầm chậm",
  "Pressure Cooker": "Nồi áp suất",
};

const SKILL_VI = {
  Novice: { label: "Mới bắt đầu", desc: "Làm quen với bếp núc" },
  Intermediate: { label: "Thành thạo", desc: "Nắm vững các kỹ thuật cơ bản" },
  Expert: { label: "Đầu bếp", desc: "Kỹ thuật nấu nướng chuyên sâu" },
};

// ─── Helper Functions for Dynamic Data Localization ─────────────────────────

export const translateFoodName = (name, lang = "vi") => {
  if (!name) return "";
  const trimmed = String(name).trim();
  if (lang === "vi") {
    return (
      FOOD_NAME_VI[trimmed] ||
      FOOD_NAME_VI_LOWER[trimmed.toLowerCase()] ||
      RECIPE_NAME_VI[trimmed] ||
      trimmed
    );
  }
  return (
    FOOD_NAME_EN[trimmed.toLowerCase()] ||
    RECIPE_NAME_EN[trimmed] ||
    trimmed
  );
};

export const translateRecipeName = (name, lang = "vi") => {
  if (!name) return "";
  const trimmed = String(name).trim();
  if (lang === "vi") {
    return RECIPE_NAME_VI[trimmed] || translateFoodName(trimmed, "vi");
  }
  return RECIPE_NAME_EN[trimmed] || translateFoodName(trimmed, "en");
};

export const translateCategory = (cat, lang = "vi") => {
  if (!cat) return "";
  return lang === "vi" ? CATEGORY_VI[cat] || cat : cat;
};

export const translateUnit = (unit, lang = "vi") => {
  if (!unit) return "";
  return lang === "vi" ? UNIT_VI[unit] || unit : unit;
};

export const translateAmount = (amount, lang = "vi") => {
  if (!amount) return "";
  if (lang !== "vi") return amount;
  return String(amount)
    .replace(/\bcups\b/gi, "cốc")
    .replace(/\bcup\b/gi, "cốc")
    .replace(/\btbsp\b/gi, "muỗng canh")
    .replace(/\btsp\b/gi, "muỗng cà phê")
    .replace(/\bcloves\b/gi, "tép")
    .replace(/\bpieces\b/gi, "miếng");
};

export const translateTime = (timeStr, lang = "vi") => {
  if (!timeStr) return "";
  if (lang !== "vi") return String(timeStr).replace(/phút/gi, "min");
  return String(timeStr).replace(/\bmins?\b/gi, "phút");
};

export const translateDifficulty = (diff, lang = "vi") => {
  if (!diff) return "";
  return lang === "vi" ? DIFFICULTY_VI[diff] || diff : diff;
};

export const translateSource = (src, lang = "vi") => {
  if (!src) return "";
  return lang === "vi" ? SOURCE_VI[src] || src : src;
};

export const translateTag = (tag, lang = "vi") => {
  if (!tag) return "";
  return lang === "vi" ? TAG_VI[tag] || tag : tag;
};

export const translateMealType = (mt, lang = "vi") => {
  if (!mt) return "";
  return lang === "vi" ? MEAL_TYPE_VI[mt] || mt : mt;
};

export const translateDay = (day, lang = "vi") => {
  if (!day) return "";
  return lang === "vi" ? DAY_VI[day] || day : day;
};

export const translateUtensil = (u, lang = "vi") => {
  if (!u) return "";
  return lang === "vi" ? UTENSIL_VI[u] || u : u;
};

export const translateSkill = (skillLabel, lang = "vi") => {
  if (lang === "vi" && SKILL_VI[skillLabel]) {
    return SKILL_VI[skillLabel];
  }
  return null;
};

export const localizeRecipe = (recipe, lang = "vi") => {
  if (!recipe) return null;
  return {
    ...recipe,
    displayName: translateRecipeName(recipe.name, lang),
    displayPrepTime: translateTime(recipe.prepTime, lang),
    displayCookTime: translateTime(recipe.cookTime, lang),
    displayDifficulty: translateDifficulty(recipe.difficulty, lang),
    displaySource: translateSource(recipe.source, lang),
    displayNotes:
      lang === "vi"
        ? RECIPE_NOTES_VI[recipe.notes] || recipe.notes
        : recipe.notes,
    displayTags: Array.isArray(recipe.tags)
      ? recipe.tags.map((tag) => translateTag(tag, lang))
      : [],
    displayIngredients: Array.isArray(recipe.ingredients)
      ? recipe.ingredients.map((ing) => ({
          ...ing,
          displayAmount: translateAmount(ing.amount, lang),
          displayUnit: translateUnit(ing.unit, lang),
          displayName: translateFoodName(ing.name, lang),
        }))
      : [],
    displaySteps: Array.isArray(recipe.steps)
      ? recipe.steps.map((s) =>
          lang === "vi" ? RECIPE_STEPS_VI[s] || s : s
        )
      : [],
  };
};

// ─── Static UI Dictionary ───────────────────────────────────────────────────
export const translations = {
  vi: {
    routes: {
      default: "Tổng quan",
      "recipe-generator": "Tạo công thức AI",
      "my-recipes": "Công thức của tôi",
      pantry: "Quản lý tủ bếp",
      "meal-planner": "Kế hoạch bữa ăn",
      "nutrition-tracking": "Dinh dưỡng & Calo",
      profile: "Cài đặt hồ sơ",
    },
    routeByName: {
      Dashboard: "Tổng quan",
      "Main Dashboard": "Tổng quan",
      "AI Recipe Generator": "Tạo công thức AI",
      "My Recipes": "Công thức của tôi",
      "Pantry Manager": "Quản lý tủ bếp",
      "Meal Planner": "Kế hoạch bữa ăn",
      "Nutrition & Tracking": "Dinh dưỡng & Calo",
      "Profile Settings": "Cài đặt hồ sơ",
    },
    sidebar: {
      subtitle: "Gian Bếp Tĩnh Tại & An Lành",
      noteTitle: "Góc Bếp An Nhiên",
      noteQuote:
        "“Nấu ăn bằng sự tĩnh tại, nuôi dưỡng cơ thể từ những nguyên liệu tươi lành tự nhiên.”",
    },
    navbar: {
      badge: "🌱 Tươi lành & Tự nhiên",
      searchPlaceholder: "Tìm món ăn, nguyên liệu...",
      notifications: "Thông báo",
      markAllRead: "Đánh dấu đã đọc",
      notifExpiringTitle: "🥦 3 nguyên liệu sắp hết hạn",
      notifExpiringDesc: "Kiểm tra tủ bếp để sử dụng trước khi hết hạn nhé!",
      notifMealPlanTitle: "🍽️ Thực đơn tuần đã sẵn sàng",
      notifMealPlanDesc: "Kế hoạch bữa ăn tuần này của bạn đã được cập nhật.",
      heyChef: "👋 Xin chào, Đầu bếp",
      myRecipes: "Công thức của tôi",
      languageLabel: "Ngôn ngữ",
      english: "Tiếng Anh",
      vietnamese: "Tiếng Việt",
      logOut: "Đăng xuất",
    },
    footer: {
      rights: "Bảo lưu mọi quyền.",
      support: "Hỗ trợ",
      privacy: "Bảo mật",
      terms: "Điều khoản sử dụng",
    },
    dashboard: {
      badge: "Ẩm thực tỉnh thức & Sống khỏe",
      heroTitle: "Chào mừng trở lại gian bếp nhỏ 🍲",
      heroSubtitle:
        "Hôm nay mình cùng chuẩn bị một bữa cơm tươi lành, cân bằng dinh dưỡng từ những nguyên liệu sẵn có trong bếp nhé.",
      ctaGenerate: "Gợi ý Mâm Cơm Lành",
      ctaPantry: "Xem Tủ Bếp",
      stats: {
        recipesCreated: "Công thức đã tạo",
        mealsPlanned: "Bữa ăn lên lịch",
        pantryItems: "Nguyên liệu tủ bếp",
        caloriesToday: "Calo hôm nay",
      },
      quickActionsTitle: "Thao tác nhanh",
      quickActions: {
        trackCalories: "Theo dõi Calo",
        aiRecipeGenerator: "Tạo công thức AI",
        myPantry: "Tủ bếp của tôi",
        mealPlanner: "Kế hoạch bữa ăn",
        myRecipes: "Công thức đã lưu",
        scanFood: "Quét ảnh món ăn",
      },
      alerts: {
        expiringSoon: (count) => `${count} nguyên liệu sắp hết hạn`,
        expired: (count) => `${count} nguyên liệu đã hết hạn`,
        noMealsTitle: "Chưa ghi nhận bữa ăn hôm nay",
        noMealsDesc: "Hãy bắt đầu theo dõi lượng calo trong ngày của bạn.",
        lowPantryTitle: "Tủ bếp sắp hết nguyên liệu",
        lowPantryDesc: (count) =>
          `Chỉ còn ${count} nguyên liệu trong tủ bếp. Hãy cân nhắc bổ sung thêm nhé.`,
      },
    },
    pages: {
      recipeGenerator: {
        title: "Trợ lý Tạo Công Thức AI",
        subtitle:
          "Sáng tạo món ngon hoặc mâm cơm gia đình Việt từ nguyên liệu sẵn có",
        singleDish: "Món đơn lẻ",
        singleDishDesc: "Một công thức hoàn chỉnh",
        vietnameseMeal: "Mâm Cơm Việt",
        vietnameseMealDesc: "Bữa cơm gia đình (3-5 món)",
        stepOf: (step, total) => `Bước ${step} / ${total}`,
        back: "Quay lại",
        next: "Tiếp theo",
        generateRecipe: "Tạo Công Thức AI",
        generateMeal: "Tạo Mâm Cơm Việt",
        generating: "AI đang chuẩn bị thực đơn...",
      },
      myRecipes: {
        title: "Sổ Tay Công Thức",
        subtitle: "Lưu trữ và quản lý những món ăn yêu thích của gia đình bạn",
        addRecipe: "Thêm công thức",
        searchPlaceholder: "Tìm theo tên món hoặc thẻ...",
      },
      pantry: {
        title: "Quản Lý Tủ Bếp",
        subtitle: "Theo dõi nguyên liệu tươi sạch và hạn sử dụng mỗi ngày",
        addIngredient: "Thêm nguyên liệu",
        allCategories: "Tất cả",
      },
      mealPlanner: {
        title: "Kế Hoạch Bữa Ăn Tuần",
        subtitle: "Sắp xếp thực đơn cân bằng dinh dưỡng cho cả tuần an lành",
        aiSuggest: "AI Gợi ý cả tuần",
        suggesting: "Đang gợi ý...",
      },
      nutrition: {
        title: "Dinh Dưỡng & Theo Dõi Calo",
        subtitle: "Lắng nghe cơ thể và duy trì năng lượng cân bằng mỗi ngày",
        tabLog: "Nhật ký hôm nay",
        tabAnalytics: "Phân tích 7 ngày",
      },
    },
  },
  en: {
    routes: {
      default: "Dashboard",
      "recipe-generator": "AI Recipe Generator",
      "my-recipes": "My Recipes",
      pantry: "Pantry Manager",
      "meal-planner": "Meal Planner",
      "nutrition-tracking": "Nutrition & Tracking",
      profile: "Profile Settings",
    },
    routeByName: {
      Dashboard: "Dashboard",
      "Main Dashboard": "Main Dashboard",
      "AI Recipe Generator": "AI Recipe Generator",
      "My Recipes": "My Recipes",
      "Pantry Manager": "Pantry Manager",
      "Meal Planner": "Meal Planner",
      "Nutrition & Tracking": "Nutrition & Tracking",
      "Profile Settings": "Profile Settings",
    },
    sidebar: {
      subtitle: "Mindful & Healing Kitchen",
      noteTitle: "Mindful Kitchen Corner",
      noteQuote:
        "“Cook with calmness, nourish your body with fresh and natural ingredients.”",
    },
    navbar: {
      badge: "🌱 Healthy & Fresh",
      searchPlaceholder: "Search dishes, ingredients...",
      notifications: "Notifications",
      markAllRead: "Mark all read",
      notifExpiringTitle: "🥦 3 pantry items expiring soon",
      notifExpiringDesc: "Check your pantry to use them before they expire!",
      notifMealPlanTitle: "🍽️ Weekly meal plan is ready",
      notifMealPlanDesc: "Your meal planner has been updated for this week.",
      heyChef: "👋 Hey, Chef",
      myRecipes: "My Recipes",
      languageLabel: "Language",
      english: "English (Tiếng Anh)",
      vietnamese: "Vietnamese (Tiếng Việt)",
      logOut: "Log Out",
    },
    footer: {
      rights: "All Rights Reserved.",
      support: "Support",
      privacy: "Privacy",
      terms: "Terms of Use",
    },
    dashboard: {
      badge: "Mindful Cooking & Healthy Living",
      heroTitle: "Welcome back to your mindful kitchen 🍲",
      heroSubtitle:
        "Let’s prepare a fresh, wholesome, and nutritionally balanced meal today from the ingredients in your pantry.",
      ctaGenerate: "Generate Healing Meal",
      ctaPantry: "View Pantry",
      stats: {
        recipesCreated: "Recipes Created",
        mealsPlanned: "Meals Planned",
        pantryItems: "Pantry Items",
        caloriesToday: "Calories Today",
      },
      quickActionsTitle: "Quick Actions",
      quickActions: {
        trackCalories: "Track Calories",
        aiRecipeGenerator: "AI Recipe Generator",
        myPantry: "My Pantry",
        mealPlanner: "Meal Planner",
        myRecipes: "My Recipes",
        scanFood: "Scan Food",
      },
      alerts: {
        expiringSoon: (count) =>
          `${count} item${count > 1 ? "s" : ""} expiring soon`,
        expired: (count) => `${count} item${count > 1 ? "s" : ""} expired`,
        noMealsTitle: "No meals logged today",
        noMealsDesc: "Start tracking your calories for today.",
        lowPantryTitle: "Pantry running low",
        lowPantryDesc: (count) =>
          `Only ${count} items in your pantry. Consider restocking.`,
      },
    },
    pages: {
      recipeGenerator: {
        title: "AI Recipe Generator",
        subtitle:
          "Create single dishes or traditional Vietnamese multi-dish meals",
        singleDish: "Single Dish",
        singleDishDesc: "One complete recipe",
        vietnameseMeal: "Vietnamese Mâm Cơm",
        vietnameseMealDesc: "Multi-dish family meal (3-5 dishes)",
        stepOf: (step, total) => `Step ${step} of ${total}`,
        back: "Back",
        next: "Next",
        generateRecipe: "Generate Recipe",
        generateMeal: "Generate Mâm Cơm",
        generating: "AI is crafting your meal...",
      },
      myRecipes: {
        title: "My Recipes",
        subtitle: "Save and organize your favorite wholesome recipes",
        addRecipe: "Add Recipe",
        searchPlaceholder: "Search by recipe name or tag...",
      },
      pantry: {
        title: "Pantry Manager",
        subtitle: "Track your fresh ingredients and expiry dates",
        addIngredient: "Add Ingredient",
        allCategories: "All",
      },
      mealPlanner: {
        title: "Weekly Meal Planner",
        subtitle: "Plan balanced, nourishing meals for the whole week",
        aiSuggest: "AI Suggest Week",
        suggesting: "Suggesting...",
      },
      nutrition: {
        title: "Nutrition & Calorie Tracking",
        subtitle: "Listen to your body and maintain balanced daily energy",
        tabLog: "Today's Log",
        tabAnalytics: "7-Day Analytics",
      },
    },
  },
};

export const useTranslation = () => {
  const language = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const t = translations[language] || translations.vi;
  return { t, language, setLanguage };
};

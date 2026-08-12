/* =========================================================
   FreshBite — data.js
   All mock data for the app lives here: categories, restaurants
   and food items. Nothing in this file touches the DOM — it only
   exports plain data + a couple of tiny lookup helpers so other
   modules can find what they need by id.
   ========================================================= */

/* ---------- Home page browse-by-category chips ---------- */
const CATEGORIES = [
  { id: "pizza", name: "Pizza", icon: "🍕" },
  { id: "burgers", name: "Burgers", icon: "🍔" },
  { id: "indian", name: "Indian", icon: "🍛" },
  { id: "chinese", name: "Chinese", icon: "🥡" },
  { id: "desserts", name: "Desserts", icon: "🍰" },
  { id: "healthy", name: "Healthy", icon: "🥗" },
  { id: "biryani", name: "Biryani", icon: "🍚" },
  { id: "beverages", name: "Beverages", icon: "🥤" }
];

/* ---------- Restaurants ---------- */
const RESTAURANTS = [
  {
    id: 1,
    name: "Spice Route",
    cuisine: ["Indian", "North Indian"],
    rating: 4.6,
    reviews: 1240,
    priceRange: "$$",
    deliveryTime: 30,
    offer: "20% OFF up to $6",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    description: "Slow-simmered curries, tandoori classics and biryani from the heart of North India, plated the way grandma intended."
  },
  {
    id: 2,
    name: "Mumbai Biryani House",
    cuisine: ["Biryani", "Indian"],
    rating: 4.7,
    reviews: 980,
    priceRange: "$$",
    deliveryTime: 35,
    offer: "Free Delivery",
    image: "https://images.unsplash.com/photo-1633945274309-2e290a3a71a0?auto=format&fit=crop&w=900&q=80",
    description: "Dum-cooked biryani, sealed and steamed in small batches all day long. One bite and you'll get why the line never stops."
  },
  {
    id: 3,
    name: "Dragon Wok",
    cuisine: ["Chinese", "Asian"],
    rating: 4.4,
    reviews: 705,
    priceRange: "$$",
    deliveryTime: 25,
    offer: "Buy 1 Get 1 on Starters",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80",
    description: "High-flame wok cooking, Indo-Chinese favorites and enough chilli oil to keep things interesting."
  },
  {
    id: 4,
    name: "Pizza Bella",
    cuisine: ["Italian", "Pizza"],
    rating: 4.5,
    reviews: 1120,
    priceRange: "$$$",
    deliveryTime: 28,
    offer: "Flat $3 OFF",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    description: "Hand-stretched dough, a 48-hour cold ferment and a wood-fired oven. Naples would approve."
  },
  {
    id: 5,
    name: "Burger Barn",
    cuisine: ["American", "Burgers"],
    rating: 4.3,
    reviews: 860,
    priceRange: "$",
    deliveryTime: 20,
    offer: "20% OFF on your first order",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    description: "Griddle-smashed patties, toasted brioche and fries that never go soggy on the ride over."
  },
  {
    id: 6,
    name: "Green Bowl",
    cuisine: ["Healthy", "Salads"],
    rating: 4.6,
    reviews: 430,
    priceRange: "$$",
    deliveryTime: 22,
    offer: "",
    image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    description: "Grain bowls, salads and smoothies built around whatever's in season. Fast food that still loves you back."
  },
  {
    id: 7,
    name: "Sweet Tooth",
    cuisine: ["Desserts", "Bakery"],
    rating: 4.8,
    reviews: 640,
    priceRange: "$$",
    deliveryTime: 18,
    offer: "10% OFF on orders above $20",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
    description: "Small-batch cakes, waffles and macarons baked fresh every morning. Dessert is not optional here."
  },
  {
    id: 8,
    name: "Taco Fiesta",
    cuisine: ["Mexican"],
    rating: 4.2,
    reviews: 320,
    priceRange: "$$",
    deliveryTime: 27,
    offer: "",
    image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=900&q=80",
    description: "Street-style tacos, burrito bowls and enough lime and chilli to wake up every taste bud."
  },
  {
    id: 9,
    name: "Brew & Chill",
    cuisine: ["Beverages", "Cafe"],
    rating: 4.5,
    reviews: 510,
    priceRange: "$",
    deliveryTime: 15,
    offer: "Free topping on any drink",
    image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80",
    description: "Cold brews, mocktails and a milk-frother that never sleeps. Your afternoon slump doesn't stand a chance."
  },
  {
    id: 10,
    name: "Curry Kingdom",
    cuisine: ["Indian", "South Indian"],
    rating: 4.4,
    reviews: 890,
    priceRange: "$$",
    deliveryTime: 32,
    offer: "15% OFF",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
    description: "Crisp dosas, filter coffee and curries built on curry leaves, coconut and a few closely-guarded spice blends."
  },
  {
    id: 11,
    name: "Noodle Street",
    cuisine: ["Chinese", "Asian"],
    rating: 4.3,
    reviews: 410,
    priceRange: "$",
    deliveryTime: 24,
    offer: "",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80",
    description: "Wok-tossed noodles and fried rice, cooked to order and delivered while the steam is still rising."
  },
  {
    id: 12,
    name: "Slice House",
    cuisine: ["Pizza", "Italian"],
    rating: 4.6,
    reviews: 980,
    priceRange: "$$",
    deliveryTime: 26,
    offer: "20% OFF on your first order",
    image: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=900&q=80",
    description: "Big, foldable New York-style slices with a crackly crust and toppings piled on with a heavy hand."
  }
];

/* ---------- Food items ---------- */
/* category values used across the app: Starters, Main Course, Biryani,
   Pizza, Burgers, Desserts, Beverages. isRecommended marks the dishes
   that show up under "Recommended" on a restaurant's menu and in the
   "Popular Dishes" section on the homepage. */
const FOODS = [
  // Spice Route (1)
  { id: 1, restaurantId: 1, name: "Paneer Tikka", category: "Starters", description: "Char-grilled cottage cheese cubes marinated in yogurt and roasted spices.", price: 8.99, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.6, isRecommended: true, calories: 320, protein: 18, carbs: 12, fat: 22, ingredients: ["Paneer", "Yogurt", "Ginger-garlic paste", "Kashmiri chilli", "Bell peppers"] },
  { id: 2, restaurantId: 1, name: "Butter Chicken", category: "Main Course", description: "Tandoori chicken simmered in a velvety tomato-butter gravy.", price: 12.99, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: true, rating: 4.7, isRecommended: true, calories: 540, protein: 34, carbs: 18, fat: 36, ingredients: ["Chicken", "Tomato", "Butter", "Cream", "Fenugreek"] },
  { id: 3, restaurantId: 1, name: "Hyderabadi Chicken Biryani", category: "Biryani", description: "Layered basmati rice and spiced chicken, slow-cooked in a sealed handi.", price: 13.99, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: true, rating: 4.8, isRecommended: true, calories: 680, protein: 32, carbs: 78, fat: 22, ingredients: ["Basmati rice", "Chicken", "Fried onions", "Saffron", "Mint"] },
  { id: 4, restaurantId: 1, name: "Gulab Jamun", category: "Desserts", description: "Warm milk-solid dumplings soaked in rose and cardamom syrup.", price: 4.99, image: "https://images.unsplash.com/photo-1601303516361-8ea9d3a2d3f0?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.5, isRecommended: false, calories: 300, protein: 5, carbs: 45, fat: 12, ingredients: ["Milk solids", "Sugar syrup", "Cardamom", "Rose water"] },

  // Mumbai Biryani House (2)
  { id: 5, restaurantId: 2, name: "Chicken Dum Biryani", category: "Biryani", description: "Fragrant dum-sealed biryani with tender chicken and caramelised onions.", price: 12.49, image: "https://images.unsplash.com/photo-1633945274309-2e290a3a71a0?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: true, rating: 4.7, isRecommended: true, calories: 650, protein: 30, carbs: 74, fat: 20, ingredients: ["Basmati rice", "Chicken", "Yogurt", "Fried onions", "Whole spices"] },
  { id: 6, restaurantId: 2, name: "Mutton Biryani", category: "Biryani", description: "Slow-braised mutton layered with long-grain rice and saffron.", price: 14.99, image: "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: true, rating: 4.8, isRecommended: true, calories: 720, protein: 36, carbs: 70, fat: 30, ingredients: ["Basmati rice", "Mutton", "Saffron", "Fried onions", "Ghee"] },
  { id: 7, restaurantId: 2, name: "Veg Dum Biryani", category: "Biryani", description: "Seasonal vegetables and paneer layered with fragrant basmati rice.", price: 10.49, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.4, isRecommended: false, calories: 520, protein: 12, carbs: 82, fat: 14, ingredients: ["Basmati rice", "Mixed vegetables", "Paneer", "Mint", "Saffron"] },
  { id: 8, restaurantId: 2, name: "Boondi Raita", category: "Starters", description: "Whisked yogurt with crisp chickpea-flour pearls and roasted cumin.", price: 2.99, image: "https://images.unsplash.com/photo-1631292784640-2b24be784d5d?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.2, isRecommended: false, calories: 120, protein: 4, carbs: 14, fat: 5, ingredients: ["Yogurt", "Boondi", "Roasted cumin", "Coriander"] },

  // Dragon Wok (3)
  { id: 9, restaurantId: 3, name: "Veg Spring Rolls", category: "Starters", description: "Crisp rolls packed with stir-fried cabbage, carrot and glass noodles.", price: 6.49, image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.3, isRecommended: false, calories: 260, protein: 5, carbs: 30, fat: 13, ingredients: ["Cabbage", "Carrot", "Glass noodles", "Spring roll wrapper"] },
  { id: 10, restaurantId: 3, name: "Chilli Chicken", category: "Starters", description: "Wok-fried chicken tossed in a sweet, sour and spicy soy glaze.", price: 9.99, image: "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: false, rating: 4.6, isRecommended: true, calories: 410, protein: 26, carbs: 24, fat: 22, ingredients: ["Chicken", "Soy sauce", "Bell peppers", "Green chilli", "Garlic"] },
  { id: 11, restaurantId: 3, name: "Hakka Noodles", category: "Main Course", description: "Wok-tossed noodles with julienned vegetables and dark soy.", price: 8.99, image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.4, isRecommended: false, calories: 480, protein: 12, carbs: 68, fat: 16, ingredients: ["Noodles", "Cabbage", "Carrot", "Soy sauce", "Spring onion"] },
  { id: 12, restaurantId: 3, name: "Kung Pao Chicken", category: "Main Course", description: "Wok-seared chicken, roasted peanuts and dried chillies in a tangy sauce.", price: 11.49, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: false, rating: 4.5, isRecommended: true, calories: 520, protein: 30, carbs: 26, fat: 30, ingredients: ["Chicken", "Peanuts", "Dried chilli", "Sichuan pepper", "Soy sauce"] },

  // Pizza Bella (4)
  { id: 13, restaurantId: 4, name: "Margherita Pizza", category: "Pizza", description: "San Marzano tomato, fresh mozzarella and basil on a wood-fired crust.", price: 9.99, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.7, isRecommended: true, calories: 640, protein: 24, carbs: 78, fat: 24, ingredients: ["Tomato sauce", "Mozzarella", "Basil", "Olive oil", "Pizza dough"] },
  { id: 14, restaurantId: 4, name: "Pepperoni Pizza", category: "Pizza", description: "Loaded with crisp-edged pepperoni and a bubbling layer of mozzarella.", price: 12.49, image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: false, rating: 4.6, isRecommended: true, calories: 720, protein: 30, carbs: 76, fat: 34, ingredients: ["Pepperoni", "Mozzarella", "Tomato sauce", "Pizza dough"] },
  { id: 15, restaurantId: 4, name: "Farmhouse Pizza", category: "Pizza", description: "Bell peppers, onion, mushroom and sweet corn on a garlic-herb base.", price: 11.49, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.4, isRecommended: false, calories: 610, protein: 20, carbs: 80, fat: 20, ingredients: ["Bell peppers", "Onion", "Mushroom", "Sweet corn", "Mozzarella"] },
  { id: 16, restaurantId: 4, name: "Garlic Bread", category: "Starters", description: "Toasted baguette brushed with garlic butter and parsley.", price: 4.99, image: "https://images.unsplash.com/photo-1573140401552-3fab0b24427f?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.3, isRecommended: false, calories: 280, protein: 6, carbs: 34, fat: 13, ingredients: ["Baguette", "Garlic", "Butter", "Parsley"] },

  // Burger Barn (5)
  { id: 17, restaurantId: 5, name: "Classic Cheeseburger", category: "Burgers", description: "Griddle-smashed beef patty, cheddar, pickles and house sauce.", price: 7.99, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: false, rating: 4.5, isRecommended: true, calories: 610, protein: 28, carbs: 40, fat: 36, ingredients: ["Beef patty", "Cheddar", "Brioche bun", "Pickles", "House sauce"] },
  { id: 18, restaurantId: 5, name: "Veggie Burger", category: "Burgers", description: "A crisp-edged chickpea and vegetable patty with fresh slaw.", price: 6.99, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.2, isRecommended: false, calories: 480, protein: 14, carbs: 52, fat: 20, ingredients: ["Chickpea patty", "Lettuce", "Tomato", "Brioche bun", "Slaw"] },
  { id: 19, restaurantId: 5, name: "BBQ Bacon Burger", category: "Burgers", description: "Double patty, crispy bacon and smoky BBQ glaze.", price: 9.49, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: false, rating: 4.6, isRecommended: true, calories: 780, protein: 38, carbs: 42, fat: 46, ingredients: ["Beef patty", "Bacon", "BBQ sauce", "Cheddar", "Brioche bun"] },
  { id: 20, restaurantId: 5, name: "Crispy Fries", category: "Starters", description: "Double-fried potato fries, salted and served piping hot.", price: 3.99, image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.4, isRecommended: false, calories: 380, protein: 5, carbs: 48, fat: 18, ingredients: ["Potato", "Salt", "Sunflower oil"] },

  // Green Bowl (6)
  { id: 21, restaurantId: 6, name: "Quinoa Buddha Bowl", category: "Main Course", description: "Quinoa, roasted chickpeas, avocado and a lemon-tahini dressing.", price: 10.99, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.7, isRecommended: true, calories: 460, protein: 16, carbs: 52, fat: 20, ingredients: ["Quinoa", "Chickpeas", "Avocado", "Tahini", "Lemon"] },
  { id: 22, restaurantId: 6, name: "Grilled Chicken Salad", category: "Main Course", description: "Grilled chicken breast over greens with a light citrus vinaigrette.", price: 11.49, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: true, rating: 4.5, isRecommended: true, calories: 380, protein: 34, carbs: 18, fat: 16, ingredients: ["Chicken breast", "Mixed greens", "Cherry tomato", "Citrus vinaigrette"] },
  { id: 23, restaurantId: 6, name: "Avocado Toast", category: "Starters", description: "Sourdough topped with smashed avocado, chilli flakes and lime.", price: 7.49, image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.4, isRecommended: false, calories: 340, protein: 9, carbs: 36, fat: 18, ingredients: ["Sourdough", "Avocado", "Chilli flakes", "Lime"] },
  { id: 24, restaurantId: 6, name: "Detox Green Smoothie", category: "Beverages", description: "Spinach, apple, cucumber and ginger blended smooth and cold.", price: 5.49, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.3, isRecommended: false, calories: 190, protein: 3, carbs: 38, fat: 2, ingredients: ["Spinach", "Apple", "Cucumber", "Ginger"] },

  // Sweet Tooth (7)
  { id: 25, restaurantId: 7, name: "Chocolate Lava Cake", category: "Desserts", description: "Warm chocolate cake with a molten centre, dusted with cocoa.", price: 6.49, image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.8, isRecommended: true, calories: 520, protein: 7, carbs: 58, fat: 28, ingredients: ["Dark chocolate", "Butter", "Eggs", "Flour", "Sugar"] },
  { id: 26, restaurantId: 7, name: "New York Cheesecake", category: "Desserts", description: "Dense, creamy baked cheesecake on a buttery biscuit base.", price: 6.99, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.7, isRecommended: true, calories: 560, protein: 8, carbs: 46, fat: 36, ingredients: ["Cream cheese", "Biscuit base", "Sugar", "Eggs"] },
  { id: 27, restaurantId: 7, name: "Assorted Macarons", category: "Desserts", description: "A box of six delicate almond-flour macarons in seasonal flavours.", price: 8.99, image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.6, isRecommended: false, calories: 420, protein: 6, carbs: 52, fat: 20, ingredients: ["Almond flour", "Egg whites", "Sugar", "Buttercream"] },
  { id: 28, restaurantId: 7, name: "Belgian Waffles", category: "Desserts", description: "Crisp waffles with maple syrup, berries and whipped cream.", price: 7.49, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.5, isRecommended: false, calories: 480, protein: 9, carbs: 60, fat: 20, ingredients: ["Flour", "Eggs", "Milk", "Maple syrup", "Berries"] },

  // Taco Fiesta (8)
  { id: 29, restaurantId: 8, name: "Chicken Tacos", category: "Main Course", description: "Three soft-shell tacos with spiced chicken, salsa and lime crema.", price: 8.49, image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: false, rating: 4.4, isRecommended: true, calories: 460, protein: 26, carbs: 40, fat: 20, ingredients: ["Chicken", "Corn tortilla", "Salsa", "Lime crema"] },
  { id: 30, restaurantId: 8, name: "Veg Burrito Bowl", category: "Main Course", description: "Rice, black beans, grilled peppers, corn salsa and guacamole.", price: 8.99, image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.3, isRecommended: false, calories: 520, protein: 14, carbs: 76, fat: 16, ingredients: ["Rice", "Black beans", "Peppers", "Corn salsa", "Guacamole"] },
  { id: 31, restaurantId: 8, name: "Nachos Supreme", category: "Starters", description: "Loaded tortilla chips with cheese sauce, jalapeños and salsa.", price: 7.99, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.5, isRecommended: true, calories: 610, protein: 14, carbs: 56, fat: 34, ingredients: ["Tortilla chips", "Cheese sauce", "Jalapeño", "Salsa"] },
  { id: 32, restaurantId: 8, name: "Churros", category: "Desserts", description: "Cinnamon-sugar dusted churros with a warm chocolate dip.", price: 5.49, image: "https://images.unsplash.com/photo-1541577141970-eebc83ebe30e?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.4, isRecommended: false, calories: 340, protein: 4, carbs: 44, fat: 16, ingredients: ["Flour", "Cinnamon", "Sugar", "Chocolate"] },

  // Brew & Chill (9)
  { id: 33, restaurantId: 9, name: "Cold Brew Coffee", category: "Beverages", description: "Slow-steeped for 18 hours for a smooth, low-acid coffee.", price: 4.49, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.6, isRecommended: true, calories: 20, protein: 0, carbs: 4, fat: 0, ingredients: ["Coffee beans", "Filtered water"] },
  { id: 34, restaurantId: 9, name: "Mango Mojito Mocktail", category: "Beverages", description: "Muddled mint and lime with fresh mango puree, served over ice.", price: 5.49, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.5, isRecommended: true, calories: 160, protein: 0, carbs: 38, fat: 0, ingredients: ["Mango", "Mint", "Lime", "Soda"] },
  { id: 35, restaurantId: 9, name: "Classic Cappuccino", category: "Beverages", description: "Espresso topped with silky steamed milk foam.", price: 3.99, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.4, isRecommended: false, calories: 110, protein: 6, carbs: 10, fat: 4, ingredients: ["Espresso", "Steamed milk"] },
  { id: 36, restaurantId: 9, name: "Blueberry Muffin", category: "Desserts", description: "A soft, buttery muffin loaded with fresh blueberries.", price: 3.49, image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.3, isRecommended: false, calories: 320, protein: 5, carbs: 44, fat: 14, ingredients: ["Flour", "Blueberries", "Butter", "Sugar"] },

  // Curry Kingdom (10)
  { id: 37, restaurantId: 10, name: "Masala Dosa", category: "Starters", description: "A crisp rice-and-lentil crepe filled with spiced potato masala.", price: 6.99, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.6, isRecommended: true, calories: 380, protein: 8, carbs: 60, fat: 12, ingredients: ["Rice batter", "Lentils", "Potato", "Mustard seeds"] },
  { id: 38, restaurantId: 10, name: "Idli Sambar", category: "Starters", description: "Steamed rice cakes served with lentil sambar and coconut chutney.", price: 5.49, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.5, isRecommended: false, calories: 260, protein: 9, carbs: 48, fat: 4, ingredients: ["Rice", "Urad dal", "Lentils", "Coconut chutney"] },
  { id: 39, restaurantId: 10, name: "Chettinad Chicken Curry", category: "Main Course", description: "Fiery South Indian chicken curry built on roasted whole spices.", price: 12.99, image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: true, rating: 4.7, isRecommended: true, calories: 540, protein: 32, carbs: 20, fat: 34, ingredients: ["Chicken", "Coconut", "Black pepper", "Curry leaves"] },
  { id: 40, restaurantId: 10, name: "Filter Coffee", category: "Beverages", description: "Strong South Indian decoction coffee with frothy milk.", price: 2.99, image: "https://images.unsplash.com/photo-1621968107537-483d5799c33e?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: true, rating: 4.4, isRecommended: false, calories: 90, protein: 3, carbs: 12, fat: 3, ingredients: ["Coffee decoction", "Milk", "Sugar"] },

  // Noodle Street (11)
  { id: 41, restaurantId: 11, name: "Veg Manchurian", category: "Starters", description: "Crisp vegetable dumplings tossed in a tangy soy-garlic sauce.", price: 7.49, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.3, isRecommended: false, calories: 340, protein: 7, carbs: 40, fat: 16, ingredients: ["Mixed vegetables", "Cornflour", "Soy sauce", "Garlic"] },
  { id: 42, restaurantId: 11, name: "Schezwan Fried Rice", category: "Main Course", description: "Wok-fried rice tossed in a fiery Schezwan chilli sauce.", price: 8.49, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.4, isRecommended: true, calories: 460, protein: 9, carbs: 70, fat: 14, ingredients: ["Rice", "Schezwan sauce", "Vegetables", "Spring onion"] },
  { id: 43, restaurantId: 11, name: "Chicken Noodles", category: "Main Course", description: "Stir-fried noodles with shredded chicken and crunchy vegetables.", price: 9.49, image: "https://images.unsplash.com/photo-1585851297794-cb44d8f0b3bd?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: false, rating: 4.5, isRecommended: true, calories: 520, protein: 26, carbs: 62, fat: 16, ingredients: ["Noodles", "Chicken", "Cabbage", "Carrot", "Soy sauce"] },
  { id: 44, restaurantId: 11, name: "Spring Onion Momos", category: "Starters", description: "Steamed dumplings filled with vegetables and spring onion.", price: 6.99, image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.4, isRecommended: false, calories: 280, protein: 7, carbs: 42, fat: 8, ingredients: ["Flour", "Cabbage", "Carrot", "Spring onion"] },

  // Slice House (12)
  { id: 45, restaurantId: 12, name: "BBQ Chicken Pizza", category: "Pizza", description: "Smoky BBQ chicken, red onion and mozzarella on a thin crust.", price: 12.99, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=80", veg: false, glutenFree: false, rating: 4.6, isRecommended: true, calories: 700, protein: 32, carbs: 74, fat: 28, ingredients: ["Chicken", "BBQ sauce", "Red onion", "Mozzarella"] },
  { id: 46, restaurantId: 12, name: "Four Cheese Pizza", category: "Pizza", description: "Mozzarella, gorgonzola, parmesan and provolone on a crisp base.", price: 11.99, image: "https://images.unsplash.com/photo-1548369937-47519962c11a?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.5, isRecommended: false, calories: 720, protein: 30, carbs: 70, fat: 36, ingredients: ["Mozzarella", "Gorgonzola", "Parmesan", "Provolone"] },
  { id: 47, restaurantId: 12, name: "Veggie Supreme Pizza", category: "Pizza", description: "Bell peppers, olives, onion, mushroom and jalapeño, fully loaded.", price: 10.99, image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.4, isRecommended: false, calories: 610, protein: 22, carbs: 78, fat: 20, ingredients: ["Bell peppers", "Olives", "Onion", "Mushroom", "Jalapeño"] },
  { id: 48, restaurantId: 12, name: "Stuffed Garlic Knots", category: "Starters", description: "Pizza dough knots stuffed with mozzarella and brushed with garlic butter.", price: 5.49, image: "https://images.unsplash.com/photo-1573140401552-3fab0b24427f?auto=format&fit=crop&w=700&q=80", veg: true, glutenFree: false, rating: 4.3, isRecommended: false, calories: 360, protein: 10, carbs: 42, fat: 16, ingredients: ["Pizza dough", "Mozzarella", "Garlic", "Butter"] }
];

/* ---------- Lookup helpers ---------- */
const getRestaurantById = (id) => RESTAURANTS.find((r) => r.id === Number(id));
const getFoodById = (id) => FOODS.find((f) => f.id === Number(id));
const getFoodsByRestaurant = (restaurantId) => FOODS.filter((f) => f.restaurantId === Number(restaurantId));
const getRecommendedFoods = (restaurantId) => getFoodsByRestaurant(restaurantId).filter((f) => f.isRecommended);

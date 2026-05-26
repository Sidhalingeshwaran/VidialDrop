// Local Storage Store for Vidial Express (Simulating backend)

const DEFAULT_HOTELS = [
  {
    id: "1",
    name: "Bhaiyya's Kitchen",
    cuisine: "North Indian • Fast Food",
    deliveryTime: "15-20 mins",
    rating: "4.5",
    color: "#FF5A5F",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "2",
    name: "South Cafe",
    cuisine: "Dosa • South Indian Meals",
    deliveryTime: "10-15 mins",
    rating: "4.2",
    color: "#00A699",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=60"
  }
];

const DEFAULT_FOODS = [
  // Bhaiyya's Kitchen
  { id: "f1", hotelId: "1", name: "Chicken Biryani", price: 180, category: "Biryani", isVeg: false, description: "Rich and spicy layered rice dish cooked with tender chicken", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60" },
  { id: "f2", hotelId: "1", name: "Paneer Butter Masala", price: 150, category: "Curry", isVeg: true, description: "Soft paneer cubes in creamy, mildly sweet tomato-based gravy", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=60" },
  { id: "f3", hotelId: "1", name: "Butter Roti", price: 15, category: "Bread", isVeg: true, description: "Soft flatbread baked in tandoor oven, glazed with rich butter", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=60" },
  
  // South Cafe
  { id: "f4", hotelId: "2", name: "Masala Dosa", price: 80, category: "South Indian", isVeg: true, description: "Crispy rice crepe filled with tempered potato mash, chutney & sambar", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=60" },
  { id: "f5", hotelId: "2", name: "Idli (2 Pcs)", price: 40, category: "South Indian", isVeg: true, description: "Soft steamed savory rice cakes served with sambar and coconut chutney", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=60" }
];

const DEFAULT_ORDERS = [
  {
    id: "1041",
    hotelId: "1",
    location: { hostel: "Vidial Hostel", block: "A", room: "201" },
    items: [{ id: "f1", name: "Chicken Biryani", price: 180, quantity: 2 }],
    total: 360,
    status: "preparing", // pending, preparing, ready, completed
    time: "10 mins ago",
    timestamp: Date.now() - 600000
  }
];

export const getHotels = () => {
  const hotels = localStorage.getItem("ve_hotels");
  if (!hotels) {
    localStorage.setItem("ve_hotels", JSON.stringify(DEFAULT_HOTELS));
    return DEFAULT_HOTELS;
  }
  return JSON.parse(hotels);
};

export const saveHotel = (hotel) => {
  const hotels = getHotels();
  const newHotel = {
    ...hotel,
    id: String(hotels.length + 1),
    rating: "4.0",
    image: hotel.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60"
  };
  hotels.push(newHotel);
  localStorage.setItem("ve_hotels", JSON.stringify(hotels));
  return newHotel;
};

export const getFoods = (hotelId) => {
  const foods = localStorage.getItem("ve_foods");
  let allFoods = DEFAULT_FOODS;
  if (foods) {
    allFoods = JSON.parse(foods);
  } else {
    localStorage.setItem("ve_foods", JSON.stringify(DEFAULT_FOODS));
  }
  return hotelId ? allFoods.filter(f => f.hotelId === hotelId) : allFoods;
};

export const saveFood = (food) => {
  const allFoods = localStorage.getItem("ve_foods") ? JSON.parse(localStorage.getItem("ve_foods")) : DEFAULT_FOODS;
  const newFood = {
    ...food,
    id: "f" + (allFoods.length + 1),
    price: Number(food.price)
  };
  allFoods.push(newFood);
  localStorage.setItem("ve_foods", JSON.stringify(allFoods));
  return newFood;
};

export const getOrders = (hotelId) => {
  const orders = localStorage.getItem("ve_orders");
  let allOrders = DEFAULT_ORDERS;
  if (orders) {
    allOrders = JSON.parse(orders);
  } else {
    localStorage.setItem("ve_orders", JSON.stringify(DEFAULT_ORDERS));
  }
  return hotelId ? allOrders.filter(o => o.hotelId === hotelId) : allOrders;
};

export const saveOrder = (order) => {
  const allOrders = localStorage.getItem("ve_orders") ? JSON.parse(localStorage.getItem("ve_orders")) : DEFAULT_ORDERS;
  const newOrder = {
    ...order,
    id: String(1000 + allOrders.length + 1),
    status: "pending",
    timestamp: Date.now(),
    time: "Just now"
  };
  allOrders.push(newOrder);
  localStorage.setItem("ve_orders", JSON.stringify(allOrders));
  return newOrder;
};

export const updateOrderStatus = (orderId, newStatus) => {
  const allOrders = localStorage.getItem("ve_orders") ? JSON.parse(localStorage.getItem("ve_orders")) : DEFAULT_ORDERS;
  const updated = allOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
  localStorage.setItem("ve_orders", JSON.stringify(updated));
  return updated;
};

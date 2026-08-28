import React, { createContext, useContext, useEffect, useState } from "react";
const Context = createContext();
export function AppProvider({ children }) {
  const [theme, setTheme] = useState(
    localStorage.getItem("tt-theme") || "light",
  );
  const [saved, setSaved] = useState(
    JSON.parse(localStorage.getItem("tt-saved") || "[1,3]"),
  );
  const [grocery, setGrocery] = useState(
    JSON.parse(localStorage.getItem("tt-grocery") || "[]"),
  );
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("tt-user") || "null"),
  );
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("tt-orders") || "[]"),
  );
  const [customerInfo, setCustomerInfo] = useState(
    JSON.parse(localStorage.getItem("tt-customer") || "null"),
  );
  const [itemAvailability, setItemAvailability] = useState(
    JSON.parse(localStorage.getItem("tt-item-avail") || "{}"),
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("tt-theme", theme);
  }, [theme]);
  useEffect(
    () => localStorage.setItem("tt-saved", JSON.stringify(saved)),
    [saved],
  );
  useEffect(
    () => localStorage.setItem("tt-grocery", JSON.stringify(grocery)),
    [grocery],
  );
  useEffect(
    () => localStorage.setItem("tt-user", JSON.stringify(user)),
    [user],
  );
  useEffect(
    () => localStorage.setItem("tt-orders", JSON.stringify(orders)),
    [orders],
  );
  useEffect(
    () => localStorage.setItem("tt-customer", JSON.stringify(customerInfo)),
    [customerInfo],
  );
  useEffect(
    () =>
      localStorage.setItem("tt-item-avail", JSON.stringify(itemAvailability)),
    [itemAvailability],
  );
  const toggleSaved = (id) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const toggleItemAvailability = (id) =>
    setItemAvailability((a) => ({
      ...a,
      [id]: a[id] === false ? true : false,
    }));
  const placeOrder = (recipe, servings = 2, customer = {}) => {
    const order = {
      orderId: Date.now(),
      recipeId: recipe.id,
      name: recipe.name,
      image: recipe.image,
      servings,
      price: Math.round((recipe.time * 3 + 180) * (servings / 2)),
      statusIndex: 0,
      customerName: customer.name || "Guest",
      customerPhone: customer.phone || "",
      address: customer.address || "",
      placedAt: new Date().toISOString(),
    };
    setOrders((o) => [order, ...o]);
    return order;
  };
  const cancelOrder = (orderId) =>
    setOrders((o) => o.filter((x) => x.orderId !== orderId));
  const updateOrderStatus = (orderId, statusIndex) =>
    setOrders((o) =>
      o.map((x) => (x.orderId === orderId ? { ...x, statusIndex } : x)),
    );
  return (
    <Context.Provider
      value={{
        theme,
        setTheme,
        saved,
        toggleSaved,
        grocery,
        setGrocery,
        user,
        setUser,
        orders,
        placeOrder,
        cancelOrder,
        updateOrderStatus,
        customerInfo,
        setCustomerInfo,
        itemAvailability,
        toggleItemAvailability,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export const useApp = () => useContext(Context);

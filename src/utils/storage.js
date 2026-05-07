export const getOrders = () =>
  JSON.parse(localStorage.getItem("rq_orders") || "[]");

export const saveOrders = (orders) =>
  localStorage.setItem("rq_orders", JSON.stringify(orders));

export const clearOrders = () =>
  localStorage.removeItem("rq_orders");

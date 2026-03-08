import OrderItem from "../models/OrderItem.js";

export async function listKitchenItemsService({ status }) {
  const filter = {
    status: status || "PENDING",
  };

  const items = await OrderItem.find(filter)
    .populate({
      path: "order",
      populate: { path: "table", select: "tableNumber" },
      select: "table",
    })
    .sort({ createdAt: 1 });

  return items.map((it) => ({
    _id: it._id,
    orderId: it.order?._id,
    tableNumber: it.order?.table?.tableNumber,
    menuItemName: it.menuItemName,
    quantity: it.quantity,
    note: it.note,
    status: it.status,
    createdAt: it.createdAt,
  }));
}


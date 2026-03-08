import Order from "../models/Order.js";
import OrderItem from "../models/OrderItem.js";
import Table from "../models/Table.js";
import MenuItem from "../models/MenuItem.js";
import { recalcOrderTotals } from "../utils/orderTotals.js";

const ACTIVE_ORDER_STATUSES = ["OPEN", "CONFIRMED", "IN_PROGRESS", "SERVED"];

export async function getActiveOrderByTableId(tableId) {
  return await Order.findOne({
    table: tableId,
    status: { $in: ACTIVE_ORDER_STATUSES },
  }).sort({ createdAt: -1 });
}

export async function openOrderByTableTokenService(qrToken) {
  const table = await Table.findOne({ qrToken });
  if (!table) return { table: null, order: null };

  const existing = await getActiveOrderByTableId(table._id);
  if (existing) return { table, order: existing };

  const order = await Order.create({
    table: table._id,
    status: "OPEN",
    paymentStatus: "UNPAID",
  });

  if (table.status !== "Bàn có khách") {
    table.status = "Bàn có khách";
    await table.save();
  }

  return { table, order };
}

export async function getOrderWithItemsService(orderId) {
  const order = await Order.findById(orderId).populate("table", "tableNumber");
  if (!order) return null;

  const items = await OrderItem.find({ order: orderId })
    .populate("menuItem", "name price imageUrl")
    .sort({ createdAt: 1 });

  return { order, items };
}

export async function addItemToOrderService({ orderId, menuItemId, quantity, note }) {
  const order = await Order.findById(orderId);
  if (!order) return { order: null, item: null, message: "Không tìm thấy đơn" };
  if (["CLOSED", "CANCELLED"].includes(order.status)) {
    return { order, item: null, message: "Đơn đã kết thúc" };
  }

  const menuItem = await MenuItem.findById(menuItemId).populate("category", "categoryName");
  if (!menuItem) return { order, item: null, message: "Không tìm thấy món" };
  if (!menuItem.isAvailable) return { order, item: null, message: "Món hiện không khả dụng" };

  const item = await OrderItem.create({
    order: orderId,
    menuItem: menuItem._id,
    menuItemName: menuItem.name,
    quantity,
    price: menuItem.price,
    note,
    status: "PENDING",
  });

  await recalcOrderTotals(orderId);
  return { order, item, message: null };
}

export async function updateOrderItemQuantityService({ orderItemId, quantity, note }) {
  const item = await OrderItem.findById(orderItemId);
  if (!item) return { item: null, orderId: null, message: "Không tìm thấy món trong đơn" };
  if (item.status === "CANCELLED") {
    return { item, orderId: item.order, message: "Món đã bị hủy" };
  }

  if (typeof quantity === "number") item.quantity = quantity;
  if (typeof note === "string") item.note = note;
  await item.save();

  await recalcOrderTotals(item.order);
  return { item, orderId: item.order, message: null };
}

export async function cancelOrderItemService(orderItemId) {
  const item = await OrderItem.findById(orderItemId);
  if (!item) return { item: null, orderId: null };
  item.status = "CANCELLED";
  await item.save();
  await recalcOrderTotals(item.order);
  return { item, orderId: item.order };
}

export async function kitchenUpdateOrderItemStatusService(orderItemId, status) {
  const item = await OrderItem.findById(orderItemId);
  if (!item) return null;
  item.status = status;
  await item.save();
  return item;
}

export async function closeOrderService(orderId) {
  const order = await Order.findById(orderId);
  if (!order) return null;

  order.status = "CLOSED";
  order.endedAt = new Date();
  await order.save();

  const table = await Table.findById(order.table);
  if (table) {
    table.status = "Bàn trống";
    await table.save();
  }

  return order;
}


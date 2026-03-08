import {
  openOrderByTableTokenService,
  getOrderWithItemsService,
  addItemToOrderService,
  updateOrderItemQuantityService,
  cancelOrderItemService,
  kitchenUpdateOrderItemStatusService,
  closeOrderService,
} from "../services/orderService.js";

export const openOrderByTableToken = async (req, res) => {
  try {
    const { qrToken } = req.params;
    const { table, order } = await openOrderByTableTokenService(qrToken);
    if (!table) return res.status(404).json({ message: "Không tìm thấy bàn" });
    res.json({ table, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrderDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await getOrderWithItemsService(id);
    if (!data) return res.status(404).json({ message: "Không tìm thấy đơn" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addItemToOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { menuItemId, quantity, note } = req.body;
    if (!menuItemId || typeof quantity !== "number") {
      return res.status(400).json({ message: "Thiếu menuItemId/quantity hoặc sai kiểu" });
    }
    const result = await addItemToOrderService({ orderId, menuItemId, quantity, note });
    if (result.message) return res.status(400).json({ message: result.message });
    res.status(201).json(result.item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateOrderItem = async (req, res) => {
  try {
    const { orderItemId } = req.params;
    const { quantity, note } = req.body;
    const result = await updateOrderItemQuantityService({ orderItemId, quantity, note });
    if (result.message) return res.status(400).json({ message: result.message });
    res.json(result.item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const cancelOrderItem = async (req, res) => {
  try {
    const { orderItemId } = req.params;
    const result = await cancelOrderItemService(orderItemId);
    if (!result.item) return res.status(404).json({ message: "Không tìm thấy món trong đơn" });
    res.json(result.item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const kitchenUpdateOrderItemStatus = async (req, res) => {
  try {
    const { orderItemId } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: "Thiếu status" });
    const item = await kitchenUpdateOrderItemStatusService(orderItemId, status);
    if (!item) return res.status(404).json({ message: "Không tìm thấy món trong đơn" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const closeOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await closeOrderService(id);
    if (!order) return res.status(404).json({ message: "Không tìm thấy đơn" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


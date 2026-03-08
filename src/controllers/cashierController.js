import { listActiveOrdersService } from "../services/cashierService.js";

export const listActiveOrders = async (req, res) => {
  try {
    const { status, paymentStatus } = req.query;
    const orders = await listActiveOrdersService({ status, paymentStatus });
    res.json(
      orders.map((o) => ({
        _id: o._id,
        tableNumber: o.table?.tableNumber,
        status: o.status,
        paymentStatus: o.paymentStatus,
        subtotal: o.subtotal,
        discount: o.discount,
        total: o.total,
        createdAt: o.createdAt,
      }))
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


import { listKitchenItemsService } from "../services/kitchenService.js";

export const listKitchenItems = async (req, res) => {
  try {
    const { status } = req.query;
    const items = await listKitchenItemsService({ status });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


import {
  createTableService,
  listTablesService,
  getTableByTokenService,
  updateTableStatusService,
  updateTableService,
  deleteTableService,
} from "../services/tableService.js";

export const createTable = async (req, res) => {
  try {
    const { tableNumber } = req.body;
    if (!tableNumber) {
      return res.status(400).json({ message: "Thiếu tableNumber" });
    }
    const table = await createTableService(req, { tableNumber });
    res.status(201).json(table);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const listTables = async (req, res) => {
  try {
    const tables = await listTablesService();
    res.json(tables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTableByToken = async (req, res) => {
  try {
    const { qrToken } = req.params;
    const table = await getTableByTokenService(qrToken);
    if (!table) return res.status(404).json({ message: "Không tìm thấy bàn" });
    res.json(table);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTableStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: "Thiếu status" });

    const table = await updateTableStatusService(id, status);
    if (!table) return res.status(404).json({ message: "Không tìm thấy bàn" });
    res.json(table);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTable = async (req, res) => {
  try {
    const { id } = req.params;
    const { tableNumber, status } = req.body;
    const table = await updateTableService(id, { tableNumber, status });
    if (!table) return res.status(404).json({ message: "Không tìm thấy bàn" });
    res.json(table);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTable = async (req, res) => {
  try {
    const { id } = req.params;
    const table = await deleteTableService(id);
    if (!table) return res.status(404).json({ message: "Không tìm thấy bàn" });
    res.json({ message: "Đã xóa bàn", id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


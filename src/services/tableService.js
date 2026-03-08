import Table from "../models/Table.js";
import { generateQrToken } from "../utils/qrToken.js";

function buildQrUrl(req, qrToken) {
  const base =
    process.env.PUBLIC_BASE_URL ||
    `${req.protocol}://${req.get("host")}`;
  return `${base}/qr/${encodeURIComponent(qrToken)}`;
}

export async function createTableService(req, { tableNumber }) {
  const qrToken = generateQrToken();
  const qrCodeUrl = buildQrUrl(req, qrToken);

  return await Table.create({
    tableNumber,
    qrToken,
    qrCodeUrl,
    status: "Bàn trống",
  });
}

export async function listTablesService() {
  return await Table.find().sort({ tableNumber: 1 });
}

export async function getTableByTokenService(qrToken) {
  return await Table.findOne({ qrToken });
}

export async function updateTableStatusService(tableId, status) {
  return await Table.findByIdAndUpdate(
    tableId,
    { status },
    { new: true }
  );
}

export async function updateTableService(tableId, data) {
  return await Table.findByIdAndUpdate(tableId, data, { new: true });
}

export async function deleteTableService(tableId) {
  return await Table.findByIdAndDelete(tableId);
}


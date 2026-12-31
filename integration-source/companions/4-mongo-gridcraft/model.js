const mongoose = require('mongoose');
const ContractDocSchema = new mongoose.Schema({
  schemaVersion: { type: String, required: true },
  namespace: { type: String, required: true },
  edition: { type: String, required: true },
  gapPx: { type: Number, default: 20 },
  routes: { type: Array, default: [] },
  models: { type: Array, default: [] },
}, { timestamps: true });
module.exports = mongoose.models.VoxelContractDoc || mongoose.model('VoxelContractDoc', ContractDocSchema);

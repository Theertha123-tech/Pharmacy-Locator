const Pharmacy = require('../models/Pharmacy');
exports.getAllPharmacies = async (req, res) => {
  try {
    const pharmacies = await Pharmacy.find();
    res.status(200).json(pharmacies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getPharmacyById = async (req, res) => {
  try {
    const pharmacy = await Pharmacy.findById(req.params.id);
    if (!pharmacy) {
      return res.status(404).json({ error: 'Pharmacy not found' });
    }
    res.status(200).json(pharmacy);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.createPharmacy = async (req, res) => {
  try {
    const { name, address, location, hours, contact } = req.body;
    const pharmacy = new Pharmacy({ name, address, location, hours, contact });
    const savedPharmacy = await pharmacy.save();
    res.status(201).json(savedPharmacy);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.updatePharmacy = (req, res) => {
  res.status(200).json({ success: true, message: `PUT update pharmacy ${req.params.id} - stub` });
};

exports.deletePharmacy = (req, res) => {
  res.status(200).json({ success: true, message: `DELETE pharmacy ${req.params.id} - stub` });
};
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
    const { name, address, lat, lng, hours, contact } = req.body;

    const pharmacy = new Pharmacy({
      name,
      address,
      location: {
        type: 'Point',
        coordinates: [lng, lat], // longitude first, then latitude
      },
      hours,
      contact,
    });

    await pharmacy.save();
    res.status(201).json(pharmacy);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.updatePharmacy = async (req, res) => {
  try {
    const { lat, lng, ...rest } = req.body;
    const updateData = { ...rest };

    if (lat !== undefined && lng !== undefined) {
      updateData.location = { type: 'Point', coordinates: [lng, lat] };
    }

    const pharmacy = await Pharmacy.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!pharmacy) return res.status(404).json({ error: 'Pharmacy not found' });
    res.json(pharmacy);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.deletePharmacy = async (req, res) => {
  try {
    const deletedPharmacy = await Pharmacy.findByIdAndDelete(req.params.id);
    if (!deletedPharmacy) {
      return res.status(404).json({ error: 'Pharmacy not found' });
    }
    res.status(200).json({ message: 'Pharmacy deleted successfully', deletedPharmacy });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const Pharmacy = require('../models/Pharmacy');

exports.getNearbyPharmacies = async (req, res) => {
  try {
    const { lat, lng, maxDistance } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ message: 'lat and lng query params are required' });
    }

    const pharmacies = await Pharmacy.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: maxDistance ? parseInt(maxDistance) : 5000
        }
      }
    });

    res.status(200).json(pharmacies);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
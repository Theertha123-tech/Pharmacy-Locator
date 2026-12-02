exports.getAllPharmacies = (req, res) => {
  res.status(200).json({ success: true, message: 'GET all pharmacies - stub' });
};

exports.getPharmacyById = (req, res) => {
  res.status(200).json({ success: true, message: `GET pharmacy ${req.params.id} - stub` });
};

exports.createPharmacy = (req, res) => {
  res.status(201).json({ success: true, message: 'POST create pharmacy - stub' });
};

exports.updatePharmacy = (req, res) => {
  res.status(200).json({ success: true, message: `PUT update pharmacy ${req.params.id} - stub` });
};

exports.deletePharmacy = (req, res) => {
  res.status(200).json({ success: true, message: `DELETE pharmacy ${req.params.id} - stub` });
};
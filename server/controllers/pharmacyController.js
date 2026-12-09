const Pharmacy = require('../models/Pharmacy');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

exports.getAllPharmacies = catchAsync(async (req, res) => {
  const pharmacies = await Pharmacy.find();
  res.status(200).json(pharmacies);
});

exports.getPharmacyById = catchAsync(async (req, res, next) => {
  const pharmacy = await Pharmacy.findById(req.params.id);
  if (!pharmacy) {
    return next(new AppError('Pharmacy not found', 404));
  }
  res.status(200).json(pharmacy);
});

exports.createPharmacy = catchAsync(async (req, res) => {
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
});

exports.updatePharmacy = catchAsync(async (req, res, next) => {
  const { lat, lng, ...rest } = req.body;
  const updateData = { ...rest };

  if (lat !== undefined && lng !== undefined) {
    updateData.location = { type: 'Point', coordinates: [lng, lat] };
  }

  const pharmacy = await Pharmacy.findByIdAndUpdate(req.params.id, updateData, { new: true });
  if (!pharmacy) return next(new AppError('Pharmacy not found', 404));
  res.json(pharmacy);
});

exports.deletePharmacy = catchAsync(async (req, res, next) => {
  const deletedPharmacy = await Pharmacy.findByIdAndDelete(req.params.id);
  if (!deletedPharmacy) {
    return next(new AppError('Pharmacy not found', 404));
  }
  res.status(200).json({ message: 'Pharmacy deleted successfully', deletedPharmacy });
});

exports.getNearbyPharmacies = catchAsync(async (req, res, next) => {
  const { lat, lng, maxDistance } = req.query;

  if (!lat || !lng) {
    return next(new AppError('lat and lng query params are required', 400));
  }

  const pharmacies = await Pharmacy.find({
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [parseFloat(lng), parseFloat(lat)],
        },
        $maxDistance: maxDistance ? parseInt(maxDistance) : 5000,
      },
    },
  });

  res.status(200).json(pharmacies);
});
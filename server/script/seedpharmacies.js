require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const Pharmacy = require("../models/Pharmacy"); // adjust path to your actual model

const MONGO_URI = process.env.MONGODB_URI;

// Sample coordinates are centered around Thiruvananthapuram, Kerala, India.
// GeoJSON format: [longitude, latitude] — note the order, MongoDB expects lng first.
const samplePharmacies = [
  {
    name: "City Care Pharmacy",
    address: "MG Road, Thiruvananthapuram, Kerala 695001",
    location: { type: "Point", coordinates: [76.9558, 8.5241] },
    hours: "8:00 AM - 10:00 PM",
    contact: "0471-2345678",
  },
  {
    name: "Apollo Pharmacy - Statue",
    address: "Statue Junction, Thiruvananthapuram, Kerala 695001",
    location: { type: "Point", coordinates: [76.9490, 8.5069] },
    hours: "24 Hours",
    contact: "0471-2345001",
  },
  {
    name: "MedPlus - Kowdiar",
    address: "Kowdiar Road, Thiruvananthapuram, Kerala 695003",
    location: { type: "Point", coordinates: [76.9601, 8.5280] },
    hours: "9:00 AM - 9:00 PM",
    contact: "0471-2345123",
  },
  {
    name: "Green Cross Pharmacy",
    address: "Pattom, Thiruvananthapuram, Kerala 695004",
    location: { type: "Point", coordinates: [76.9540, 8.5160] },
    hours: "8:30 AM - 10:30 PM",
    contact: "0471-2345456",
  },
  {
    name: "LifeCare Medicals",
    address: "Vellayambalam, Thiruvananthapuram, Kerala 695010",
    location: { type: "Point", coordinates: [76.9530, 8.5190] },
    hours: "24 Hours",
    contact: "0471-2345789",
  },
  {
    name: "Sree Ram Pharmacy",
    address: "Sasthamangalam, Thiruvananthapuram, Kerala 695010",
    location: { type: "Point", coordinates: [76.9630, 8.5100] },
    hours: "9:00 AM - 9:30 PM",
    contact: "0471-2346001",
  },
  {
    name: "Wellness Forever Pharmacy",
    address: "Vazhuthacaud, Thiruvananthapuram, Kerala 695014",
    location: { type: "Point", coordinates: [76.9510, 8.5020] },
    hours: "8:00 AM - 11:00 PM",
    contact: "0471-2346234",
  },
  {
    name: "Netmeds Store - Kesavadasapuram",
    address: "Kesavadasapuram, Thiruvananthapuram, Kerala 695004",
    location: { type: "Point", coordinates: [76.9570, 8.5310] },
    hours: "9:00 AM - 9:00 PM",
    contact: "0471-2346567",
  },
  {
    name: "Family Care Pharmacy",
    address: "Peroorkada, Thiruvananthapuram, Kerala 695005",
    location: { type: "Point", coordinates: [76.9650, 8.5370] },
    hours: "8:00 AM - 10:00 PM",
    contact: "0471-2346890",
  },
  {
    name: "St. Mary's Pharmacy",
    address: "Pettah, Thiruvananthapuram, Kerala 695024",
    location: { type: "Point", coordinates: [76.9710, 8.4950] },
    hours: "24 Hours",
    contact: "0471-2347123",
  },
  {
    name: "Trivandrum Medical Stores",
    address: "Palayam, Thiruvananthapuram, Kerala 695034",
    location: { type: "Point", coordinates: [76.9470, 8.5060] },
    hours: "9:00 AM - 10:00 PM",
    contact: "0471-2347456",
  },
  {
    name: "Good Health Pharmacy",
    address: "Ulloor, Thiruvananthapuram, Kerala 695011",
    location: { type: "Point", coordinates: [76.9480, 8.5390] },
    hours: "8:00 AM - 9:30 PM",
    contact: "0471-2347789",
  },
];

async function seedDatabase() {
  try {
    if (!MONGO_URI) {
      throw new Error("MONGO_URI is not defined. Check your .env file.");
    }

    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB.");

    // Clear existing pharmacies before seeding (comment out if you want to append instead)
    await Pharmacy.deleteMany({});
    console.log("Existing pharmacy data cleared.");

    const inserted = await Pharmacy.insertMany(samplePharmacies);
    console.log(`Inserted ${inserted.length} sample pharmacies.`);
  } catch (err) {
    console.error("Error seeding database:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
  }
}

seedDatabase();
// All sample (fake) data used across the Life Link prototype.
// Change values here and every page updates automatically.

export const sampleLocation = {
  label: "MG Road, Bengaluru, Karnataka",
  lat: 12.9757,
  lng: 77.6061,
  accuracy: "± 12 m",
};

export type Facility = {
  name: string;
  type: "Hospital" | "Ambulance" | "Police" | "Fire Station" | "Pharmacy";
  distanceKm: number;
  etaMin: number;
  phone: string;
  open24h: boolean;
};

export const nearbyFacilities: Facility[] = [
  { name: "City Care Multispeciality Hospital", type: "Hospital", distanceKm: 1.2, etaMin: 5, phone: "080-4000-1122", open24h: true },
  { name: "St. Mary's General Hospital", type: "Hospital", distanceKm: 2.8, etaMin: 9, phone: "080-4000-3344", open24h: true },
  { name: "Rapid Response Ambulance Unit", type: "Ambulance", distanceKm: 0.9, etaMin: 4, phone: "080-4000-5566", open24h: true },
  { name: "Central Police Station", type: "Police", distanceKm: 1.6, etaMin: 6, phone: "080-4000-7788", open24h: true },
  { name: "MG Road Fire Station", type: "Fire Station", distanceKm: 2.1, etaMin: 7, phone: "080-4000-9900", open24h: true },
  { name: "HealthPlus 24x7 Pharmacy", type: "Pharmacy", distanceKm: 0.5, etaMin: 2, phone: "080-4000-2468", open24h: false },
];

export const medicalProfile = {
  name: "Aarav Sharma",
  age: 19,
  gender: "Male",
  bloodGroup: "B+",
  heightCm: 175,
  weightKg: 68,
  allergies: ["Penicillin", "Peanuts"],
  conditions: ["Mild asthma"],
  medications: ["Salbutamol inhaler (as needed)"],
  organDonor: true,
  insurance: "HealthSecure Student Plan · #HS-20481",
  notes: "Carries an inhaler in his backpack. Speaks Hindi and English.",
};

export type Contact = { name: string; relation: string; phone: string; primary?: boolean };

export const emergencyContacts: Contact[] = [
  { name: "Priya Sharma", relation: "Mother", phone: "+91 98450 12345", primary: true },
  { name: "Rajesh Sharma", relation: "Father", phone: "+91 98450 67890" },
  { name: "Dr. Meera Iyer", relation: "Family Doctor", phone: "+91 99000 11223" },
  { name: "Rohan Verma", relation: "Roommate", phone: "+91 97400 44556" },
];

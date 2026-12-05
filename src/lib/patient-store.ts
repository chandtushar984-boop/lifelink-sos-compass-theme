// Demo "database" of Life Link patients, stored in this browser (localStorage).
// Each patient has a unique ID (like LL-1001). The QR code only holds that ID,
// never the medical details. In a real product this would live in a shared
// online database so a rescuer's phone could look up anyone's QR code.
import { useEffect, useState } from "react";
import { emergencyContacts, medicalProfile, type Contact } from "./sample-data";

export type MedicalProfile = typeof medicalProfile;
export type Patient = MedicalProfile & { id: string; contacts: Contact[] };
type State = { activeId: string; patients: Patient[] };

const KEY = "lifelink-patients";
const EVENT = "lifelink-store";

// The demo users everyone starts with.
function seedPatients(): Patient[] {
  return [
    { id: "LL-1001", ...medicalProfile, contacts: emergencyContacts },
    {
      id: "LL-1002", name: "Ananya Rao", age: 34, gender: "Female", bloodGroup: "O-", heightCm: 162, weightKg: 58,
      allergies: ["Sulfa drugs"], conditions: ["Type 1 diabetes"], medications: ["Insulin (pump)"],
      organDonor: true, insurance: "CarePlus Family · #CP-77120", notes: "Insulin pump fitted on left abdomen. Check blood sugar first.",
      contacts: [{ name: "Vikram Rao", relation: "Husband", phone: "+91 98860 22113", primary: true }],
    },
    {
      id: "LL-1003", name: "Joseph Fernandes", age: 68, gender: "Male", bloodGroup: "A+", heightCm: 170, weightKg: 74,
      allergies: [], conditions: ["Hypertension", "Atrial fibrillation"], medications: ["Warfarin 5 mg", "Amlodipine 5 mg"],
      organDonor: false, insurance: "SeniorShield · #SS-30455", notes: "On blood thinners — risk of heavy bleeding.",
      contacts: [{ name: "Maria Fernandes", relation: "Daughter", phone: "+91 99450 77881", primary: true }],
    },
  ];
}
const seedState = (): State => ({ activeId: "LL-1001", patients: seedPatients() });

export function readState(): State {
  if (typeof window === "undefined") return seedState();
  const raw = localStorage.getItem(KEY);
  if (raw) {
    try { return JSON.parse(raw) as State; } catch { /* fall back to seed */ }
  }
  // First visit: bring over edits saved by the earlier version of the app.
  const s = seedState();
  const first = s.patients[0]!;
  try {
    const oldProfile = localStorage.getItem("lifelink-medical");
    const oldContacts = localStorage.getItem("lifelink-contacts");
    if (oldProfile) Object.assign(first, JSON.parse(oldProfile));
    if (oldContacts) first.contacts = JSON.parse(oldContacts) as Contact[];
  } catch { /* ignore */ }
  return s;
}

function writeState(s: State) {
  localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new Event(EVENT));
}

export function getActive(s: State): Patient {
  return s.patients.find((p) => p.id === s.activeId) ?? s.patients[0]!;
}

// React hook: the whole store, kept in sync across pages.
export function usePatientStore() {
  const [state, setState] = useState<State>(seedState);
  useEffect(() => {
    const load = () => setState(readState());
    load();
    window.addEventListener(EVENT, load);
    window.addEventListener("storage", load);
    return () => { window.removeEventListener(EVENT, load); window.removeEventListener("storage", load); };
  }, []);
  return state;
}

export function updateActive(changes: Partial<Patient>) {
  const s = readState();
  writeState({ ...s, patients: s.patients.map((p) => (p.id === s.activeId ? { ...p, ...changes, id: p.id } : p)) });
}

export function resetActive(part: "profile" | "contacts") {
  const s = readState();
  const original = seedPatients().find((p) => p.id === s.activeId);
  if (!original) return;
  const { id: _id, contacts, ...profile } = original;
  updateActive(part === "contacts" ? { contacts } : profile);
}

export function setActivePatient(id: string) {
  writeState({ ...readState(), activeId: id });
}

export function registerPatient(input: { name: string; age: number; bloodGroup: string; contactName: string; contactPhone: string; contactRelation: string }) {
  const id = "LL-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const patient: Patient = {
    id, name: input.name, age: input.age, gender: "", bloodGroup: input.bloodGroup, heightCm: 0, weightKg: 0,
    allergies: [], conditions: [], medications: [], organDonor: false, insurance: "", notes: "",
    contacts: input.contactName ? [{ name: input.contactName, relation: input.contactRelation, phone: input.contactPhone, primary: true }] : [],
  };
  const s = readState();
  writeState({ activeId: id, patients: [...s.patients, patient] });
  return id;
}

export function findPatient(id: string): Patient | undefined {
  return readState().patients.find((p) => p.id === id);
}

// ---- QR code text format: "LIFELINK:<patient id>" ----
export const qrText = (id: string) => `LIFELINK:${id}`;
export function parseQrText(text: string): string | null {
  const m = /^LIFELINK:(LL-[A-Z0-9]{4,8})$/.exec(text.trim());
  return m ? m[1]! : null;
}

// ---- Scan hand-off (sessionStorage, so the ID never appears in the URL) ----
export function rememberScan(id: string) {
  sessionStorage.setItem("lifelink-scanned", id);
  const history = JSON.parse(localStorage.getItem("lifelink-scan-history") ?? "[]") as { id: string; at: string }[];
  localStorage.setItem("lifelink-scan-history", JSON.stringify([{ id, at: new Date().toISOString() }, ...history.filter((h) => h.id !== id)].slice(0, 5)));
}

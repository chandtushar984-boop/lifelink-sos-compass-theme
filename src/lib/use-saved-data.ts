// Simple hooks used by the Medical Profile and Contacts pages.
// They read and edit the currently selected patient in the patient store.
import type { Contact } from "./sample-data";
import { getActive, resetActive, updateActive, usePatientStore, type MedicalProfile } from "./patient-store";

export type { MedicalProfile };

export function useMedicalProfile() {
  const { id: _id, contacts: _c, ...profile } = getActive(usePatientStore());
  return [profile as MedicalProfile, (next: MedicalProfile) => updateActive(next), () => resetActive("profile")] as const;
}

export function useContacts() {
  const p = getActive(usePatientStore());
  return [p.contacts, (next: Contact[]) => updateActive({ contacts: next }), () => resetActive("contacts")] as const;
}

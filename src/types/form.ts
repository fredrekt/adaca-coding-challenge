import type { Patient } from "./patient";

export type CreatePatientData = Omit<Patient, "id" | "age" | "remarks"> & {
  age: string;
  remarks?: string;
};

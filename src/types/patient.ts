export type PatientGender = "Male" | "Female" | "Other";

export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: PatientGender;
  email: string;
  phone: string;
  remarks: string;
}

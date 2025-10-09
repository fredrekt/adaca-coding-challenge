import type { Character } from "../types/character";
import type { Patient, PatientGender } from "../types/patient";

/**
 * Transforms an array of Character objects into an array of Patient objects.
 * It generates mock data for Patient-specific fields like age, email, phone, and remarks.
 *
 * @param characters Data from the Rick and Morty API
 * @returns An array of Patient objects.
 */
export const transformCharactersToPatients = (
  characters: Character[]
): Patient[] => {
  return characters.map((char) => {
    const id = parseInt(char.id, 10);
    const name = char.name;
    const gender: PatientGender =
      char.gender === "Male" || char.gender === "Female"
        ? char.gender
        : "Other";

    const age = Math.floor(Math.random() * 60) + 18;
    const email = `${name.toLowerCase().replace(/\s/g, ".")}.${id}@example.com`;
    const phone = `+1-${Math.floor(100 + Math.random() * 900)}-${Math.floor(
      100 + Math.random() * 900
    )}-${Math.floor(1000 + Math.random() * 9000)}`;
    const remarks = `-`;

    return {
      id,
      name,
      age,
      gender,
      email,
      phone,
      remarks,
    };
  });
};

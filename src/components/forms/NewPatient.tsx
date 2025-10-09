import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../Button";
import Input from "../Input";
import type { CreatePatientData } from "../../types/form";
import type { PatientGender } from "../../types/patient";
import { PATIENT_GENDERS } from "../../constants/patient";

// Validation schema
const patientSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  age: z
    .string()
    .min(1, "Age is required")
    .refine((val) => !isNaN(Number(val)), "Age must be a valid number")
    .refine((val) => Number(val) >= 1, "Age must be at least 1")
    .refine((val) => Number(val) <= 120, "Age must be less than 120"),
  gender: z
    .enum(PATIENT_GENDERS as [PatientGender, ...PatientGender[]])
    .refine((val) => val !== undefined, {
      message: "Please select a gender",
    }),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  remarks: z.string().optional(),
});

interface NewPatientProps {
  onSubmit?: (data: CreatePatientData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

const NewPatient: React.FC<NewPatientProps> = ({
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CreatePatientData>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      name: "",
      age: "",
      gender: "Male",
      email: "",
      phone: "",
      remarks: "",
    },
  });

  const handleFormSubmit = async (data: CreatePatientData) => {
    try {
      await onSubmit?.(data);
      reset();
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Add New Patient</h2>
        <p className="mt-1 text-gray-600">
          Fill in the patient information below
        </p>
      </div>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* Name Field */}
        <div>
          <Input
            label="Full Name"
            {...register("name")}
            placeholder="Enter patient's full name"
            className={errors.name ? "border-red-500" : ""}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        {/* Age and Gender Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label="Age"
              type="text"
              {...register("age")}
              placeholder="Enter age"
              maxLength={3}
              onKeyPress={(e) => {
                // Only allow numbers
                if (
                  !/[0-9]/.test(e.key) &&
                  e.key !== "Backspace" &&
                  e.key !== "Delete" &&
                  e.key !== "Tab"
                ) {
                  e.preventDefault();
                }
              }}
              className={errors.age ? "border-red-500" : ""}
            />
            {errors.age && (
              <p className="mt-1 text-sm text-red-600">{errors.age.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gender
            </label>
            <select
              {...register("gender")}
              className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                errors.gender ? "border-red-500" : "border-gray-300"
              }`}
            >
              {PATIENT_GENDERS.map((gender) => (
                <option key={gender} value={gender}>
                  {gender}
                </option>
              ))}
            </select>
            {errors.gender && (
              <p className="mt-1 text-sm text-red-600">
                {errors.gender.message}
              </p>
            )}
          </div>
        </div>

        {/* Email Field */}
        <div>
          <Input
            label="Email Address"
            type="email"
            {...register("email")}
            placeholder="Enter email address"
            className={errors.email ? "border-red-500" : ""}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <Input
            label="Phone Number"
            {...register("phone")}
            placeholder="Enter phone number"
            className={errors.phone ? "border-red-500" : ""}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>

        {/* Remarks Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Remarks
          </label>
          <textarea
            {...register("remarks")}
            rows={3}
            placeholder="Enter any additional remarks (optional)"
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 pt-6 border-t">
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting || isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="min-w-[100px]"
          >
            {isSubmitting || isLoading ? "Creating..." : "Create"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default NewPatient;

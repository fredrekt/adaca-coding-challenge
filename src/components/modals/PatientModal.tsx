import React from "react";
import Modal from "../Modal";
import NewPatient from "../forms/NewPatient";
import type { CreatePatientData } from "../../types/form";

interface PatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreatePatientData) => void;
  isLoading: boolean;
}

const PatientModal: React.FC<PatientModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}) => {
  return (
    <Modal title="Add New Patient" isOpen={isOpen} onClose={onClose} size="md">
      <NewPatient
        onSubmit={onSubmit}
        onCancel={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};

export default PatientModal;

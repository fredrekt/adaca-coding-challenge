import PageHeader from "../components/PageHeader";
import Table from "../components/Table";
import { TABLE_ICON_SIZE } from "../constants/icons";
import type { Patient } from "../types/patient";
import { RiDeleteBinLine, RiEditLine } from "@remixicon/react";

const mockData: Patient[] = [
  {
    id: 1,
    name: "Alice Smith",
    age: 45,
    gender: "Female",
    email: "alice.s@example.com",
    phone: "555-1111",
    remarks: "Follow-up needed",
  },
  {
    id: 2,
    name: "Bob Johnson",
    age: 62,
    gender: "Male",
    email: "bob.j@example.com",
    phone: "555-2222",
    remarks: "Diabetic, regular check-ups",
  },
  {
    id: 3,
    name: "Charlie Brown",
    age: 30,
    gender: "Male",
    email: "charlie.b@example.com",
    phone: "555-3333",
    remarks: "Asthma, stable",
  },
  {
    id: 4,
    name: "Diana Prince",
    age: 50,
    gender: "Female",
    email: "diana.p@example.com",
    phone: "555-4444",
    remarks: "Arthritis, medication review",
  },
  {
    id: 5,
    name: "Eve Adams",
    age: 28,
    gender: "Female",
    email: "eve.a@example.com",
    phone: "555-5555",
    remarks: "New patient",
  },
];

const columns = [
  { header: "ID", accessor: "id" as keyof Patient },
  { header: "Name", accessor: "name" as keyof Patient },
  { header: "Age", accessor: "age" as keyof Patient },
  { header: "Gender", accessor: "gender" as keyof Patient },
  { header: "Email", accessor: "email" as keyof Patient },
  { header: "Phone", accessor: "phone" as keyof Patient },
  { header: "Remarks", accessor: "remarks" as keyof Patient },
  {
    header: "",
    accessor: () => (
      <div className="flex gap-4 items-center">
        <RiEditLine className="cursor-pointer" size={TABLE_ICON_SIZE} />
        <RiDeleteBinLine className="cursor-pointer" size={TABLE_ICON_SIZE} />
      </div>
    ),
  },
];

const Dashboard = () => {
  return (
    <>
      <PageHeader title="Dashboard" subText="Overview of system activities" />
      <Table columns={columns} data={mockData} />
    </>
  );
};

export default Dashboard;

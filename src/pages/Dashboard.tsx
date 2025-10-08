import { CHARACTERS_QUERY } from "../lib/graphql/queries/characters";
import { useQuery } from "@apollo/client/react";
import PageHeader from "../components/PageHeader";
import Table from "../components/Table";
import { TABLE_ICON_SIZE } from "../constants/icons";
import type { Patient } from "../types/patient";
import { RiDeleteBinLine, RiEditLine } from "@remixicon/react";
import Alert from "../components/Alert";
import { useMemo, memo, useState } from "react";
import { transformCharactersToPatients } from "../utils/createMockUtil";
import type { CharactersResponse } from "../types/api";
import Input from "../components/Input";
import Button from "../components/Button";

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

const Dashboard = memo(() => {
  const [searchValue, setSearchValue] = useState<string>("");
  const { data, loading, error } = useQuery<CharactersResponse>(
    CHARACTERS_QUERY,
    {
      errorPolicy: "all",
      fetchPolicy: "cache-first",
      notifyOnNetworkStatusChange: true,
    }
  );

  const listOfPatients = useMemo(() => {
    const characters = data?.characters?.results;

    if (!Array.isArray(characters) || characters.length === 0) {
      return [];
    }

    const patients = transformCharactersToPatients(characters);
    const query = searchValue.trim().toLowerCase();
    if (!query) return patients;

    return patients.filter((p) => {
      const idStr = String(p.id);
      return (
        p.name.toLowerCase().includes(query) ||
        p.email.toLowerCase().includes(query) ||
        p.phone.toLowerCase().includes(query) ||
        idStr.includes(query)
      );
    });
  }, [data?.characters?.results, searchValue]);

  const errorMessage = useMemo(() => {
    if (!error) return null;

    if ("networkError" in error && error.networkError) {
      return "Network error: Please check your connection.";
    }

    if (
      "graphQLErrors" in error &&
      Array.isArray(error.graphQLErrors) &&
      error.graphQLErrors.length > 0
    ) {
      return "GraphQL error: Invalid query or server issue.";
    }

    return "Something went wrong while fetching data.";
  }, [error]);

  const cta = (
    <div className="flex items-center gap-3">
      <Input
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder="Search patients"
        className="w-64"
      />
      <Button onClick={() => {}}>Add Patient</Button>
    </div>
  );

  return (
    <>
      <PageHeader
        title="Dashboard"
        subText="Overview of system activities"
        cta={cta}
      />
      {errorMessage && (
        <Alert className="mb-6" type="error" message={errorMessage} />
      )}
      <Table
        isLoading={loading}
        columns={columns}
        data={listOfPatients as unknown as Record<string, unknown>[]}
      />
    </>
  );
});

Dashboard.displayName = "Dashboard";

export default Dashboard;

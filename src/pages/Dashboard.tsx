import { CHARACTERS_PAGINATED_QUERY } from "../lib/graphql/queries/characters";
import { useQuery } from "@apollo/client/react";
import PageHeader from "../components/PageHeader";
import Table from "../components/Table";
import { TABLE_ICON_SIZE } from "../constants/icons";
import type { Patient } from "../types/patient";
import { RiDeleteBinLine, RiEditLine } from "@remixicon/react";
import Alert from "../components/Alert";
import { useMemo, memo, useState } from "react";
import { transformCharactersToPatients } from "../utils/createMockUtil";
import type {
  CharactersResponse,
  CharactersQueryVariables,
} from "../types/api";
import Input from "../components/Input";
import Button from "../components/Button";
import Pagination from "../components/Pagination";
import { DEFAULT_PAGE_SIZE } from "../constants/pagination";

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
  const [page, setPage] = useState<number>(1);
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  useMemo(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchValue);
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchValue]);

  const variables: CharactersQueryVariables = {
    page,
    ...(debouncedSearch && {
      filter: {
        name: debouncedSearch,
      },
    }),
  };

  const { data, loading, error } = useQuery<CharactersResponse>(
    CHARACTERS_PAGINATED_QUERY,
    {
      variables,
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

    return transformCharactersToPatients(characters);
  }, [data?.characters?.results]);

  const paginationInfo = data?.characters?.info;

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
      {paginationInfo && (
        <Pagination
          page={page}
          pageSize={DEFAULT_PAGE_SIZE}
          total={paginationInfo.count}
          onPageChange={setPage}
        />
      )}
    </>
  );
});

Dashboard.displayName = "Dashboard";

export default Dashboard;

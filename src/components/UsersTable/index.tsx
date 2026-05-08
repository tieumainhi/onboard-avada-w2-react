import { useMemo, useState } from "react";
import { BlockStack, Card, DataTable, InlineStack, Pagination, Text } from "@shopify/polaris";

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    joinDate: string;
};

type SortColumn = "name" | "email" | "role" | "joinDate";
type SortDirection = "ascending" | "descending";

const MOCK_USERS: User[] = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin", joinDate: "2024-01-15" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Editor", joinDate: "2024-02-20" },
    { id: 3, name: "Carol White", email: "carol@example.com", role: "Viewer", joinDate: "2024-03-10" },
    { id: 4, name: "David Brown", email: "david@example.com", role: "Editor", joinDate: "2024-01-25" },
    { id: 5, name: "Emma Davis", email: "emma@example.com", role: "Admin", joinDate: "2024-04-05" },
    { id: 6, name: "Frank Miller", email: "frank@example.com", role: "Viewer", joinDate: "2024-02-14" },
    { id: 7, name: "Grace Lee", email: "grace@example.com", role: "Editor", joinDate: "2024-03-30" },
    { id: 8, name: "Henry Wilson", email: "henry@example.com", role: "Viewer", joinDate: "2024-04-12" },
    { id: 9, name: "Iris Taylor", email: "iris@example.com", role: "Editor", joinDate: "2024-05-01" },
    { id: 10, name: "Jack Anderson", email: "jack@example.com", role: "Admin", joinDate: "2024-01-05" }
];

const columnOrder: SortColumn[] = ["name", "email", "role", "joinDate"];

const compareValues = (a: string, b: string) => a.localeCompare(b);

const UsersTable = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [sortColumn, setSortColumn] = useState<SortColumn>("name");
    const [sortDirection, setSortDirection] = useState<SortDirection>("ascending");

    const itemsPerPage = 5;

    const sortedUsers = useMemo(() => {
        const sorted = [...MOCK_USERS].sort((left, right) => {
            const leftValue = left[sortColumn];
            const rightValue = right[sortColumn];
            const comparison = compareValues(leftValue, rightValue);
            return sortDirection === "ascending" ? comparison : -comparison;
        });

        return sorted;
    }, [sortColumn, sortDirection]);

    const paginatedUsers = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return sortedUsers.slice(startIndex, startIndex + itemsPerPage);
    }, [currentPage, sortedUsers]);

    const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);

    const handleSort = (index: number, direction: SortDirection) => {
        setSortColumn(columnOrder[index]);
        setSortDirection(direction);
        setCurrentPage(1);
    };

    const rows = paginatedUsers.map((user) => [user.name, user.email, user.role, user.joinDate]);

    return (
        <BlockStack gap="300">
            <Text as="h3" variant="headingMd">
                Users
            </Text>

            <DataTable
                columnContentTypes={["text", "text", "text", "text"]}
                headings={["Name", "Email", "Role", "Join Date"]}
                rows={rows}
                sortable={[true, true, true, true]}
                initialSortColumnIndex={0}
                defaultSortDirection={sortDirection}
                onSort={handleSort}
            />

            <Card>
                <InlineStack align="space-between" blockAlign="center" gap="200">
                    <Text as="p" variant="bodySm">
                        Showing {(currentPage - 1) * itemsPerPage + 1} -{" "}
                        {Math.min(currentPage * itemsPerPage, sortedUsers.length)} of {sortedUsers.length} users
                    </Text>
                    <Pagination
                        hasPrevious={currentPage > 1}
                        onPrevious={() => setCurrentPage((page) => page - 1)}
                        hasNext={currentPage < totalPages}
                        onNext={() => setCurrentPage((page) => page + 1)}
                        label={`Page ${currentPage} of ${totalPages}`}
                    />
                </InlineStack>
            </Card>
        </BlockStack>
    );
};

export default UsersTable;

import { useEffect, useMemo, useState } from "react";
import {
    Badge,
    BlockStack,
    Button,
    Card,
    Checkbox,
    InlineStack,
    Modal,
    ResourceList,
    Text,
    TextField
} from "@shopify/polaris";
import { DeleteIcon, MinusCircleIcon } from "@shopify/polaris-icons";
import { STORAGE_KEY } from "../../const";

type Todo = {
    id: number;
    text: string;
    isCompleted: boolean;
};

const INITIAL_TODOS: Todo[] = [
    { id: 1, text: "quis ut nam facilis et officia qui", isCompleted: false },
    { id: 2, text: "fugiat veniam minus", isCompleted: true }
];

const loadInitialTodos = (): Todo[] => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return INITIAL_TODOS;

        const parsed = JSON.parse(stored) as Todo[];
        return Array.isArray(parsed) ? parsed : INITIAL_TODOS;
    } catch {
        localStorage.removeItem(STORAGE_KEY);
        return INITIAL_TODOS;
    }
};

const TodoList = () => {
    const [todos, setTodos] = useState<Todo[]>(loadInitialTodos);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [newTodo, setNewTodo] = useState("");
    const [newTodoError, setNewTodoError] = useState<string | undefined>();

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        } catch {
            console.error("Failed to save todos to localStorage");
        }
    }, [todos]);

    const selectedCount = selectedIds.length;

    const toggleTodo = (id: number) => {
        setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo)));
    };

    const deleteTodo = (id: number) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
        setSelectedIds((prev) => prev.filter((selectedId) => selectedId !== id));
    };

    const toggleSelected = (id: number, checked: boolean) => {
        setSelectedIds((prev) => {
            if (checked) {
                return prev.includes(id) ? prev : [...prev, id];
            }

            return prev.filter((selectedId) => selectedId !== id);
        });
    };

    const setSelectedStatus = (status: boolean) => {
        if (selectedIds.length === 0) return;

        setTodos((prev) =>
            prev.map((todo) => (selectedIds.includes(todo.id) ? { ...todo, isCompleted: status } : todo))
        );
    };

    const deleteSelected = () => {
        if (selectedIds.length === 0) return;
        setTodos((prev) => prev.filter((todo) => !selectedIds.includes(todo.id)));
        setSelectedIds([]);
    };

    const openCreateModal = () => {
        setNewTodoError(undefined);
        setIsCreateOpen(true);
    };

    const closeCreateModal = () => {
        setIsCreateOpen(false);
        setNewTodo("");
        setNewTodoError(undefined);
    };

    const createTodo = () => {
        const value = newTodo.trim();

        if (!value) {
            setNewTodoError("Title is required");
            return;
        }

        setTodos((prev) => [
            ...prev,
            {
                id: Date.now(),
                text: value,
                isCompleted: false
            }
        ]);
        closeCreateModal();
    };

    const todoSummary = useMemo(() => {
        const completedCount = todos.filter((todo) => todo.isCompleted).length;
        return `${todos.length} todos • ${completedCount} complete`;
    }, [todos]);

    return (
        <BlockStack gap="400">
            <InlineStack align="space-between" blockAlign="center">
                <BlockStack gap="100">
                    <Text as="h1" variant="headingMd">
                        Todoes
                    </Text>
                    {selectedCount > 0 ? (
                        <InlineStack gap="100" blockAlign="center">
                            <Button
                                icon={MinusCircleIcon}
                                size="slim"
                                variant="tertiary"
                                onClick={() => setSelectedIds([])}
                                accessibilityLabel="Clear selected items"
                            />
                            <Text as="p" variant="bodySm" tone="subdued">
                                {selectedCount} selected
                            </Text>
                        </InlineStack>
                    ) : (
                        <Text as="p" variant="bodySm" tone="subdued">
                            {todoSummary}
                        </Text>
                    )}
                </BlockStack>

                <Button variant="primary" size="slim" onClick={openCreateModal}>
                    Create
                </Button>
            </InlineStack>

            <Card>
                <ResourceList
                    items={todos}
                    renderItem={(item: Todo) => {
                        const statusTone = item.isCompleted ? "success" : "attention";
                        const statusLabel = item.isCompleted ? "Complete" : "Incomplete";

                        return (
                            <ResourceList.Item id={String(item.id)} onClick={() => {}}>
                                <InlineStack align="space-between" blockAlign="center" gap="400">
                                    <Checkbox
                                        checked={selectedIds.includes(item.id)}
                                        onChange={(checked) => toggleSelected(item.id, checked)}
                                        label={
                                            <Text
                                                as="span"
                                                variant="bodySm"
                                                tone={item.isCompleted ? "subdued" : undefined}
                                            >
                                                {item.text}
                                            </Text>
                                        }
                                    />

                                    <InlineStack align="end" gap="200" blockAlign="center">
                                        <Badge tone={statusTone as "attention" | "success"}>{statusLabel}</Badge>
                                        <Button size="slim" onClick={() => toggleTodo(item.id)}>
                                            {item.isCompleted ? "Incomplete" : "Complete"}
                                        </Button>
                                        <Button
                                            size="slim"
                                            tone="critical"
                                            icon={DeleteIcon}
                                            onClick={() => deleteTodo(item.id)}
                                            accessibilityLabel={`Delete ${item.text}`}
                                        >
                                            Delete
                                        </Button>
                                    </InlineStack>
                                </InlineStack>
                            </ResourceList.Item>
                        );
                    }}
                />
            </Card>

            {selectedCount > 0 ? (
                <InlineStack align="center" blockAlign="center">
                    <Card>
                        <InlineStack gap="200">
                            <Button onClick={() => setSelectedStatus(true)}>Complete</Button>
                            <Button onClick={() => setSelectedStatus(false)}>Incomplete</Button>
                            <Button tone="critical" onClick={deleteSelected}>
                                Delete
                            </Button>
                        </InlineStack>
                    </Card>
                </InlineStack>
            ) : null}

            <Modal
                open={isCreateOpen}
                onClose={closeCreateModal}
                title="Create todo"
                primaryAction={{
                    content: "Add",
                    onAction: createTodo
                }}
                secondaryActions={[
                    {
                        content: "Cancel",
                        onAction: closeCreateModal
                    }
                ]}
            >
                <Modal.Section>
                    <BlockStack gap="300">
                        <TextField
                            label="Title"
                            value={newTodo}
                            onChange={(value) => {
                                setNewTodo(value);
                                if (newTodoError) setNewTodoError(undefined);
                            }}
                            autoComplete="off"
                            error={newTodoError}
                            placeholder="Enter task title"
                        />
                    </BlockStack>
                </Modal.Section>
            </Modal>
        </BlockStack>
    );
};

export default TodoList;

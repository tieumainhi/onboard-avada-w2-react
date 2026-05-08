import "@shopify/polaris/build/esm/styles.css";
import TodoList from "./components/TodoList";
import UsersTable from "./components/UsersTable";
import Header from "./components/Header";
import { BlockStack, Card, Layout, Page } from "@shopify/polaris";

function App() {
    return (
        <Page fullWidth>
            <BlockStack gap="400">
                <Header />
                <Layout>
                    <Layout.Section variant="oneHalf">
                        <Card>
                            <TodoList />
                        </Card>
                    </Layout.Section>

                    <Layout.Section variant="oneHalf">
                        <Card>
                            <UsersTable />
                        </Card>
                    </Layout.Section>
                </Layout>
            </BlockStack>
        </Page>
    );
}

export default App;

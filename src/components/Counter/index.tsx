import { useState } from "react";
import { Button, Card, InlineStack, Text } from "@shopify/polaris";

const Counter = () => {
    const [count, setCount] = useState(0);

    return (
        <Card>
            <Text as="h2" variant="headingMd">
                Counter
            </Text>
            <Text as="p" variant="bodyMd">
                Current value: {count}
            </Text>
            <InlineStack gap="200" align="start">
                <Button onClick={() => setCount((prev) => prev - 1)}>-</Button>
                <Button onClick={() => setCount(0)}>Reset</Button>
                <Button onClick={() => setCount((prev) => prev + 1)}>+</Button>
            </InlineStack>
        </Card>
    );
};

export default Counter;

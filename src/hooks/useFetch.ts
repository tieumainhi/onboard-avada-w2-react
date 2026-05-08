import { useEffect, useState } from "react";

type UseFetchResult<T> = {
    data: T | null;
    isLoading: boolean;
    error: string | null;
};

export const useFetch = <T>(url: string): UseFetchResult<T> => {
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const run = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }

                const result = (await response.json()) as T;
                setData(result);
            } catch (err) {
                if (err instanceof DOMException && err.name === "AbortError") {
                    throw err;
                }
                setError(err instanceof Error ? err.message : "Unexpected error");
            } finally {
                setIsLoading(false);
            }
        };
        run();
    }, [url]);

    return { data, isLoading, error };
};

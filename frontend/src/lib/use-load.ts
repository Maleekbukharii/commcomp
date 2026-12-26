import { useEffect, useState } from "react";
import { ApiError } from "./api";

interface LoadState<T> {
  data?: T;
  error?: ApiError;
}

/**
 * Loads data when the component appears, and again after retry().
 * `load` must keep the same identity between renders.
 */
export function useLoad<T>(load: () => Promise<T>) {
  const [state, setState] = useState<LoadState<T>>({});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    load().then(
      (data) => current && setState({ data }),
      (error: unknown) =>
        current &&
        setState({
          error:
            error instanceof ApiError
              ? error
              : new ApiError("Something went wrong while loading.", 0),
        }),
    );
    return () => {
      current = false;
    };
  }, [load, attempt]);

  function retry() {
    setState({});
    setAttempt((n) => n + 1);
  }

  return { ...state, retry };
}

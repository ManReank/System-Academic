import React from "react";
import { RefreshCw } from "lucide-react";

export function useApiData(loader) {
  const [state, setState] = React.useState({
    data: null,
    loading: true,
    error: "",
  });
  const load = React.useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: "" }));
    try {
      const data = await loader();
      setState({ data, loading: false, error: "" });
    } catch (error) {
      setState((current) => ({
        ...current,
        loading: false,
        error: error.message || "Data tidak dapat dimuat.",
      }));
    }
  }, [loader]);

  React.useEffect(() => {
    load();
  }, [load]);
  return { ...state, reload: load };
}

export function RequestState({ loading, error, onRetry, children }) {
  if (loading)
    return (
      <div className="request-state" role="status">
        <span className="request-spinner" />
        Memuat data akademik...
      </div>
    );
  if (error)
    return (
      <section className="request-state request-state--error" role="alert">
        <b>Data belum dapat ditampilkan</b>
        <p>{error}</p>
        <button className="btn-dark" type="button" onClick={onRetry}>
          <RefreshCw size={14} /> Coba lagi
        </button>
      </section>
    );
  return children;
}

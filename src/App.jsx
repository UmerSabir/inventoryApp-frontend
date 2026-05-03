import { useEffect } from "react";
import AppRoutes from "./app/routes";
import useAuthStore from "./store/authStore";
import Toast from "./components/ui/Toast";

function App() {
  const hydrate = useAuthStore((state) => state.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <>
      <AppRoutes />
      <Toast />
    </>
  );
}

export default App;
``
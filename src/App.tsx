import AppRoutes from "./routes/AppRoutes";
import useIdeasData from "./hooks/useIdeasData";
import { useEffect } from "react";
function App() {
  const { data } = useIdeasData();
  useEffect(() => {
    console.log(data);
  });
  return <AppRoutes />;
}

export default App;

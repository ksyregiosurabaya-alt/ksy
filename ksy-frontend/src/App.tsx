import { Routes, Route } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { internalLoginPath, internalPath } from "./utils/constants";

function App() {
  return (
    <Routes>
      <Route path={internalLoginPath} element={<Login />} />
      <Route
        path={internalPath}
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/user`}
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;

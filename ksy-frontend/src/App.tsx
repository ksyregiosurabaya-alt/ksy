import { Routes, Route } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import User from "./pages/User";
import AddUser from "./pages/User/add";
import EditUser from "./pages/User/edit";
import ViewUser from "./pages/User/view";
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
            <User />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/user/add`}
        element={
          <PrivateRoute>
            <AddUser />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/user/edit/:id`}
        element={
          <PrivateRoute>
            <EditUser />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/user/view/:id`}
        element={
          <PrivateRoute>
            <ViewUser />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;

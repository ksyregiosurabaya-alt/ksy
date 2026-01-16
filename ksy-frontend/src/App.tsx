import { Routes, Route } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import User from "./pages/User";
import AddUser from "./pages/User/add";
import EditUser from "./pages/User/edit";
import ViewUser from "./pages/User/view";
import Member from "./pages/Member";
import AddMember from "./pages/Member/add";
import EditMember from "./pages/Member/edit";
import ViewMember from "./pages/Member/view";
import Book from "./pages/Book";
import AddBook from "./pages/Book/add";
import EditBook from "./pages/Book/edit";
import ViewBook from "./pages/Book/view";
import Banner from "./pages/Banner";
import AddBanner from "./pages/Banner/add";
import EditBanner from "./pages/Banner/edit";
import ViewBanner from "./pages/Banner/view";
import Content from "./pages/Content";
import AddContent from "./pages/Content/add";
import EditContent from "./pages/Content/edit";
import ViewContent from "./pages/Content/view";
import StaticPage from "./pages/StaticPage";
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
      <Route
        path={`${internalPath}/member`}
        element={
          <PrivateRoute>
            <Member />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/member/add`}
        element={
          <PrivateRoute>
            <AddMember />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/member/edit/:id`}
        element={
          <PrivateRoute>
            <EditMember />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/member/view/:id`}
        element={
          <PrivateRoute>
            <ViewMember />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/book`}
        element={
          <PrivateRoute>
            <Book />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/book/add`}
        element={
          <PrivateRoute>
            <AddBook />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/book/edit/:id`}
        element={
          <PrivateRoute>
            <EditBook />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/book/view/:id`}
        element={
          <PrivateRoute>
            <ViewBook />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/banner`}
        element={
          <PrivateRoute>
            <Banner />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/banner/add`}
        element={
          <PrivateRoute>
            <AddBanner />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/banner/edit/:id`}
        element={
          <PrivateRoute>
            <EditBanner />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/banner/view/:id`}
        element={
          <PrivateRoute>
            <ViewBanner />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/content`}
        element={
          <PrivateRoute>
            <Content />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/content/add`}
        element={
          <PrivateRoute>
            <AddContent />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/content/edit/:id`}
        element={
          <PrivateRoute>
            <EditContent />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/content/view/:id`}
        element={
          <PrivateRoute>
            <ViewContent />
          </PrivateRoute>
        }
      />
      <Route
        path={`${internalPath}/static-page`}
        element={
          <PrivateRoute>
            <StaticPage />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;

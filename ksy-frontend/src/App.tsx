import { Routes, Route } from "react-router-dom";
import PrivateRouteInternal from "./components/PrivateRouteInternal";
import {
  internalLoginPath,
  internalPath,
  memberLoginPath,
} from "./constants/navigation";
import { lazy, Suspense } from "react";

import MemberLogin from "./pages/MemberLogin";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BookList from "./pages/BookList";
import BookDetail from "./pages/BookDetail";
import ContentList from "./pages/ContentList";
import ContentDetail from "./pages/ContentDetail";

const Login = lazy(() => import("./pages/Login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const User = lazy(() => import("./pages/User"));
const AddUser = lazy(() => import("./pages/User/add"));
const EditUser = lazy(() => import("./pages/User/edit"));
const ViewUser = lazy(() => import("./pages/User/view"));
const Member = lazy(() => import("./pages/Member"));
const AddMember = lazy(() => import("./pages/Member/add"));
const EditMember = lazy(() => import("./pages/Member/edit"));
const ViewMember = lazy(() => import("./pages/Member/view"));
const Book = lazy(() => import("./pages/Book"));
const AddBook = lazy(() => import("./pages/Book/add"));
const EditBook = lazy(() => import("./pages/Book/edit"));
const ViewBook = lazy(() => import("./pages/Book/view"));
const Banner = lazy(() => import("./pages/Banner"));
const AddBanner = lazy(() => import("./pages/Banner/add"));
const EditBanner = lazy(() => import("./pages/Banner/edit"));
const ViewBanner = lazy(() => import("./pages/Banner/view"));
const Content = lazy(() => import("./pages/Content"));
const AddContent = lazy(() => import("./pages/Content/add"));
const EditContent = lazy(() => import("./pages/Content/edit"));
const ViewContent = lazy(() => import("./pages/Content/view"));
const StaticPage = lazy(() => import("./pages/StaticPage"));

function App() {
  return (
    <Suspense fallback={<div>loading...</div>}>
      <Routes>
        <Route path={internalLoginPath} element={<Login />} />
        <Route
          path={internalPath}
          element={
            <PrivateRouteInternal>
              <Dashboard />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/user`}
          element={
            <PrivateRouteInternal>
              <User />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/user/add`}
          element={
            <PrivateRouteInternal>
              <AddUser />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/user/edit/:id`}
          element={
            <PrivateRouteInternal>
              <EditUser />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/user/view/:id`}
          element={
            <PrivateRouteInternal>
              <ViewUser />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/member`}
          element={
            <PrivateRouteInternal>
              <Member />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/member/add`}
          element={
            <PrivateRouteInternal>
              <AddMember />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/member/edit/:id`}
          element={
            <PrivateRouteInternal>
              <EditMember />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/member/view/:id`}
          element={
            <PrivateRouteInternal>
              <ViewMember />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/book`}
          element={
            <PrivateRouteInternal>
              <Book />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/book/add`}
          element={
            <PrivateRouteInternal>
              <AddBook />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/book/edit/:id`}
          element={
            <PrivateRouteInternal>
              <EditBook />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/book/view/:id`}
          element={
            <PrivateRouteInternal>
              <ViewBook />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/banner`}
          element={
            <PrivateRouteInternal>
              <Banner />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/banner/add`}
          element={
            <PrivateRouteInternal>
              <AddBanner />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/banner/edit/:id`}
          element={
            <PrivateRouteInternal>
              <EditBanner />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/banner/view/:id`}
          element={
            <PrivateRouteInternal>
              <ViewBanner />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/content`}
          element={
            <PrivateRouteInternal>
              <Content />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/content/add`}
          element={
            <PrivateRouteInternal>
              <AddContent />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/content/edit/:id`}
          element={
            <PrivateRouteInternal>
              <EditContent />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/content/view/:id`}
          element={
            <PrivateRouteInternal>
              <ViewContent />
            </PrivateRouteInternal>
          }
        />
        <Route
          path={`${internalPath}/static-page`}
          element={
            <PrivateRouteInternal>
              <StaticPage />
            </PrivateRouteInternal>
          }
        />

        <Route path={memberLoginPath} element={<MemberLogin />} />
        <Route path={"/"} element={<Home />} />
        <Route path={"/about"} element={<About />} />
        <Route path={"/contact"} element={<Contact />} />
        <Route path={"/book"} element={<BookList />} />
        <Route path={"/book/:id"} element={<BookDetail />} />
        <Route path={"/content"} element={<ContentList />} />
        <Route path={"/content/:id"} element={<ContentDetail />} />
      </Routes>
    </Suspense>
  );
}

export default App;

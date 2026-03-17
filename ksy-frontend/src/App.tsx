import { Routes, Route } from "react-router-dom";
import PrivateRouteInternal from "./components/PrivateRouteInternal";
import {
  internalLoginPath,
  internalPath,
  memberLoginPath,
} from "./constants/navigation";
import MemberLogin from "./pages/MemberLogin";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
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
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BookList from "./pages/BookList";
import BookDetail from "./pages/BookDetail";
import ContentList from "./pages/ContentList";
import ContentDetail from "./pages/ContentDetail";

function App() {
  return (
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
  );
}

export default App;

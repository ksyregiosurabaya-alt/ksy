import { Breadcrumbs, Link, Typography } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import { useLocation, Link as RouterLink } from "react-router-dom";

export const nameMap: Record<string, string> = {
  user: "Pengguna",
  member: "Anggota",
  book: "Buku",
  banner: "Banner",
  content: "Konten",
  "static-page": "Halaman Statis",
  add: "Tambah Data",
  edit: "Ubah Data",
  view: "Detail Data",
};

export const CustomBreadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((path) => path);
  const isObjectId = (path: string) => {
    return !isNaN(Number(path)) || path.length > 20;
  };

  return (
    pathnames.length > 1 && (
      <Breadcrumbs aria-label="breadcrumb" separator="/" className="flex p-4">
        <Link
          underline="hover"
          sx={{ display: "flex", alignItems: "center" }}
          color="inherit"
          component={RouterLink}
          to="/"
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Dasbor
        </Link>
        {pathnames.map((value, index) => {
          if (!index) return null;
          if (isObjectId(value)) return null;

          const to = `/${pathnames.slice(0, index + 1).join("/")}`;
          const nextPath = pathnames[index + 1];
          const isLastVisible =
            index === pathnames.length - 1 ||
            (nextPath && isObjectId(nextPath));
          const displayName =
            nameMap[value] || value.charAt(0).toUpperCase() + value.slice(1);

          return isLastVisible ? (
            <Typography key={to} color="text.primary" fontWeight="bold">
              {displayName}
            </Typography>
          ) : (
            <Link
              key={to}
              underline="hover"
              color="inherit"
              component={RouterLink}
              to={to}
            >
              {displayName}
            </Link>
          );
        })}
      </Breadcrumbs>
    )
  );
};

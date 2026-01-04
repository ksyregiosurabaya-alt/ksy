import { LinearProgress, Box } from "@mui/material";
import { useLoading } from "../context/Loading";

const Loading = () => {
  const { loading } = useLoading();

  if (!loading) return null;

  return (
    <Box
      sx={{ position: "fixed", top: 0, left: 0, width: "100%", zIndex: 2000 }}
    >
      <LinearProgress sx={{ zIndex: 1301 }} />
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.6)",
          zIndex: 1300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      />
    </Box>
  );
};

export default Loading;

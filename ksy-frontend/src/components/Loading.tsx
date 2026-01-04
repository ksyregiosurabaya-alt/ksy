import { LinearProgress, Box, Backdrop } from "@mui/material";
import { useLoading } from "../context/Loading";

const Loading = () => {
  const { loading } = useLoading();

  if (!loading) return null;

  return (
    <Box
      sx={{ position: "fixed", top: 0, left: 0, width: "100%", zIndex: 2000 }}
    >
      <LinearProgress sx={{ zIndex: 1301 }} />
      <Backdrop
        sx={(theme) => ({ color: "#fff", zIndex: theme.zIndex.drawer + 1 })}
        open={true}
      />
    </Box>
  );
};

export default Loading;

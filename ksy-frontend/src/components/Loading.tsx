import { LinearProgress, Box, Backdrop } from "@mui/material";
import { useLoading } from "../context/Loading";

const Loading = () => {
  const { loading } = useLoading();

  if (!loading) return null;

  return (
    <Box className="fixed top-0 left-0 w-full z-2000">
      <LinearProgress className="z-1301" />
      <Backdrop className="text-white z-1301" open />
    </Box>
  );
};

export default Loading;

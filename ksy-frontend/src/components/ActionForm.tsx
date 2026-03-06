import ArrowBackIosNew from "@mui/icons-material/ArrowBackIosNew";
import Save from "@mui/icons-material/Save";
import { Box, Button } from "@mui/material";
import { Link } from "react-router-dom";

interface ActionFormProps {
  backPath: string;
  loading: boolean;
  isEditable?: boolean;
}

export const ActionForm = ({
  backPath,
  loading,
  isEditable = true,
}: ActionFormProps) => (
  <Box className="flex justify-end gap-4 mt-4">
    <Button
      component={Link}
      to={backPath}
      variant="contained"
      startIcon={<ArrowBackIosNew />}
      sx={{ bgcolor: "info.dark" }}
      disabled={loading}
    >
      Kembali
    </Button>
    {isEditable && (
      <Button
        color="success"
        variant="contained"
        type="submit"
        loading={loading}
        disabled={loading}
        startIcon={<Save />}
      >
        Simpan
      </Button>
    )}
  </Box>
);

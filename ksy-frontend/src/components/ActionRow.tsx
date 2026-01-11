import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";
import ViewIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";

interface ActionRowProps {
  onEdit?: VoidFunction;
  onView?: VoidFunction;
  onDelete?: VoidFunction;
}

export const ActionRow = ({ onEdit, onView, onDelete }: ActionRowProps) => (
  <>
    {onEdit && (
      <Button
        size="small"
        variant="contained"
        color="secondary"
        onClick={onEdit}
        sx={{ mr: 1 }}
        startIcon={<EditIcon fontSize="small" />}
      >
        Ubah
      </Button>
    )}
    {onView && (
      <Button
        size="small"
        variant="contained"
        onClick={onView}
        sx={{ mr: 1, bgcolor: "info.dark" }}
        startIcon={<ViewIcon fontSize="small" />}
      >
        Lihat
      </Button>
    )}
    {onDelete && (
      <Button
        size="small"
        variant="contained"
        color="error"
        onClick={onDelete}
        startIcon={<DeleteIcon fontSize="small" />}
      >
        Hapus
      </Button>
    )}
  </>
);

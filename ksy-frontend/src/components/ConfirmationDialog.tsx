import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";

interface ConfirmationDialogProps {
  open: boolean;
  title: string;
  content: string;
  handleClose: () => void;
  handleConfirm: () => void;
}

export const ConfirmationDialog = ({
  open,
  title,
  content,
  handleClose,
  handleConfirm,
}: ConfirmationDialogProps) => (
  <Dialog
    open={open}
    onClose={handleClose}
    aria-labelledby="alert-dialog-title"
    aria-describedby="alert-dialog-description"
  >
    <DialogTitle id="alert-dialog-title">{title}</DialogTitle>
    <DialogContent>{content}</DialogContent>
    <DialogActions>
      <Button onClick={handleClose}>Tidak</Button>
      <Button onClick={handleConfirm} autoFocus>
        Ya
      </Button>
    </DialogActions>
  </Dialog>
);

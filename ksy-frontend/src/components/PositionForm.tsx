import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { memberAreas, memberPositions } from "../constants/member";
import DeleteIcon from "@mui/icons-material/Delete";

interface PositionFormProps {
  currentIndex?: number;
  firstPosition?: boolean;
  positionValue?: string;
  areaValue?: string;
  disabled?: boolean;
  onChangePosition?: (value: string, index: number) => void;
  onChangeArea?: (value: string, index: number) => void;
  onDelete?: (index: number) => void;
}

export const PositionForm = ({
  currentIndex = 0,
  firstPosition = false,
  positionValue = "",
  areaValue = "",
  disabled = false,
  onChangePosition,
  onChangeArea,
  onDelete,
}: PositionFormProps) => {
  return (
    <Box className="gap-4 mt-4 grid grid-cols-[1fr_1fr_100px]">
      <FormControl className="w-full" required disabled={disabled}>
        <InputLabel id="demo-simple-select-required-label">Jabatan</InputLabel>
        <Select
          labelId="demo-simple-select-required-label"
          id="demo-simple-select-required"
          label="Jabatan *"
          required
          disabled={disabled}
          value={positionValue}
          onChange={(event) =>
            onChangePosition &&
            onChangePosition(event.target.value, currentIndex)
          }
        >
          {memberPositions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl className="w-full" required disabled={disabled}>
        <InputLabel id="demo-simple-select-required-label">Area</InputLabel>
        <Select
          labelId="demo-simple-select-required-label"
          id="demo-simple-select-required"
          label="Area *"
          required
          disabled={disabled}
          value={areaValue}
          onChange={(event) =>
            onChangeArea && onChangeArea(event.target.value, currentIndex)
          }
        >
          {memberAreas.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {!firstPosition && onDelete && (
        <Button
          className="w-full h-max self-center"
          variant="contained"
          color="error"
          onClick={() => onDelete(currentIndex)}
          startIcon={<DeleteIcon fontSize="small" />}
        >
          Hapus
        </Button>
      )}
    </Box>
  );
};

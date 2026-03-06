import {
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";

interface PasswordFieldProps {
  label?: string;
  error?: boolean;
  disabled: boolean;
  helperText?: React.ReactNode;
  required?: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const PasswordField = ({
  label = "Kata Sandi",
  error = false,
  disabled,
  helperText,
  required = true,
  onChange,
}: PasswordFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const id = `password-${label}`;

  return (
    <FormControl
      variant="outlined"
      required={required}
      error={error}
      disabled={disabled}
    >
      <InputLabel htmlFor={id}>{label}</InputLabel>
      <OutlinedInput
        id={id}
        type={showPassword ? "text" : "password"}
        required={required}
        label={label}
        disabled={disabled}
        onChange={onChange}
        endAdornment={
          <InputAdornment position="end">
            <IconButton
              aria-label={
                showPassword ? "sembunyikan kata sandi" : "tampilkan kata sandi"
              }
              onClick={() => setShowPassword((show) => !show)}
              onMouseDown={(event) => event.preventDefault()}
              edge="end"
            >
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        }
      />
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

import { useEffect, useState } from "react";
import { Alert, Box, Button, TextField, Typography } from "@mui/material";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";
import { internalPath } from "../../constants/navigation";
import { PasswordField } from "../../components/PasswordField";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      navigate(internalPath, { replace: true });
    }
  }, [token, navigate]);

  if (token) {
    return null;
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      setLoading(true);
      const result = await api.post("/auth/login", {
        username,
        password,
      });

      localStorage.setItem("token", result.data.token);
      localStorage.setItem("userId", result.data.user.id);
      navigate(internalPath);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      if (err.response) {
        const serverMessage = err.response.data?.message;
        setError(serverMessage || "Username atau Kata Sandi salah");
      } else if (err.request) {
        setError("Server tidak merespon. Pastikan server jalan.");
      } else {
        setError("Terjadi kesalahan sistem.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="flex flex-col items-center">
      <Typography variant="h4" component="h1" color="white">
        KSY - Admin Panel
      </Typography>
      <Box
        className="flex flex-col gap-6 rounded-xl bg-white mt-8 p-8 w-[80%] md:w-100"
        component="form"
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          label="Username"
          required
          disabled={loading}
          onChange={(event) => setUsername(event.target.value)}
        />
        <PasswordField
          disabled={loading}
          required
          onChange={(event) => setPassword(event.target.value)}
        />
        <Button
          color="primary"
          loading={loading}
          style={{ letterSpacing: "4px" }}
          variant="contained"
          type="submit"
          size="large"
        >
          Masuk
        </Button>
      </Box>
    </Box>
  );
}

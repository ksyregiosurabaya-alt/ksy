import { useEffect, useState } from "react";
import { Alert, Box, Button, TextField, Typography } from "@mui/material";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      navigate("/internal", { replace: true });
    }
  }, [token, navigate]);

  if (token) {
    return null;
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        username,
        password,
      });

      localStorage.setItem("token", res.data.token);
      navigate("/internal");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      if (err.response) {
        const serverMessage = err.response.data?.message;
        setError(serverMessage || "Username atau Password salah");
      } else if (err.request) {
        setError("Server tidak merespon. Pastikan server jalan.");
      } else {
        setError("Terjadi kesalahan sistem.");
      }
    }
  };

  return (
    <Box className="flex flex-col items-center">
      <Typography variant="h3" component="h1" color="white">
        KSY - Admin Panel
      </Typography>
      <Box
        className="w-full flex flex-col gap-6 rounded-xl bg-white mt-8 px-16 py-10"
        component="form"
        onSubmit={handleSubmit}
      >
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <TextField
          label="Username"
          required
          placeholder="Username"
          onChange={(event) => setUsername(event.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          required
          onChange={(event) => setPassword(event.target.value)}
        />

        <Button
          className="bg-[#D12648]"
          style={{ letterSpacing: "4px" }}
          variant="contained"
          type="submit"
          size="large"
        >
          Login
        </Button>
      </Box>
    </Box>
  );
}

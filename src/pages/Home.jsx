import { useEffect, useState } from "react";
import { Container, Typography, Box, Alert } from "@mui/material";

import CommonInput from "../components/CommonInput";
import CommonDropdown from "../components/CommonDropdown";

import ENDPOINTS from "../api/endpoints";
import { apiGet } from "../api/apiUtils";

export default function Home() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [countries, setCountries] = useState([]);

  const [error, setError] = useState(null);

  useEffect(() => {
    loadCountries();
  }, []);

  const loadCountries = async () => {
    const { data, error } = await apiGet(ENDPOINTS.COUNTRIES, {
      fields: "name"
    });

    if (error) {
      setError(error);
      return;
    }

    const formatted = data.map((c) => ({
      label: c.name.common,
      value: c.name.common,
    }));

    setCountries(formatted);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Home Page – Common Error Handling
      </Typography>

      {/* Display global error */}
      {error && <Alert severity="error">{error}</Alert>}

      <Box sx={{ display: "grid", gap: 3, maxWidth: 500, mt: 3 }}>
        <CommonInput
          label="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <CommonDropdown
          label="Select Country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          options={countries}
        />
      </Box>
    </Container>
  );
}

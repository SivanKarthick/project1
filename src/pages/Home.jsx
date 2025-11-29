import { useEffect, useState } from "react";
import { Container, Typography, Box } from "@mui/material";

import CommonInput from "../components/CommonInput";
import CommonDropdown from "../components/CommonDropdown";

import ENDPOINTS from "../api/endpoints";
import { apiGet } from "../api/apiUtils";

export default function Home() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    loadCountries();
  }, []);

  const loadCountries = async () => {
    try {
      const data = await apiGet(ENDPOINTS.COUNTRIES);

      const formatted = data.map((c) => ({
        label: c.name.common,
        value: c.name.common,
      }));

      setCountries(formatted);
    } catch (err) {
      console.error("Failed to load countries:", err);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Home Page – Common API & Components
      </Typography>

      <Box sx={{ display: "grid", gap: 3, maxWidth: 500 }}>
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

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6">Entered Details:</Typography>
        <Typography>Name: {name || "-"}</Typography>
        <Typography>Country: {country || "-"}</Typography>
      </Box>
    </Container>
  );
}

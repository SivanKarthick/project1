import { TextField } from "@mui/material";

export default function CommonInput({ label, value, onChange, ...rest }) {
  return (
    <TextField
      label={label}
      variant="outlined"
      fullWidth
      value={value}
      onChange={onChange}
      {...rest}
    />
  );
}

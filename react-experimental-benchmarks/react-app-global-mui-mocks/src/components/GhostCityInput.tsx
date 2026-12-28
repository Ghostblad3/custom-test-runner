import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostCityInput({ label = 'GhostCityInput', onValueChange }: GhostCityInputProps) {
  const [value, setValue] = useState('');

  return (
    <TextField
      label={label}
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        onValueChange?.(e.target.value);
      }}
    />
  );
}

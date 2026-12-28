import { useState } from 'react';
import { TextField } from '@mui/material';

export interface CompactCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactCityInput({ label = 'CompactCityInput', onValueChange }: CompactCityInputProps) {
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

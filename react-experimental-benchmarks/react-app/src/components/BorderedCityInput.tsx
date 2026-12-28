import { useState } from 'react';
import { TextField } from '@mui/material';

export interface BorderedCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedCityInput({ label = 'BorderedCityInput', onValueChange }: BorderedCityInputProps) {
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

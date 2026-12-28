import { useState } from 'react';
import { TextField } from '@mui/material';

export interface DenseCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseCityInput({ label = 'DenseCityInput', onValueChange }: DenseCityInputProps) {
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

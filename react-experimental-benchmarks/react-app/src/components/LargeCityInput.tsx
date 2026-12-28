import { useState } from 'react';
import { TextField } from '@mui/material';

export interface LargeCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeCityInput({ label = 'LargeCityInput', onValueChange }: LargeCityInputProps) {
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

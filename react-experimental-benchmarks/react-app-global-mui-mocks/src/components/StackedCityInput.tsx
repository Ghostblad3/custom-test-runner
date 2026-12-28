import { useState } from 'react';
import { TextField } from '@mui/material';

export interface StackedCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedCityInput({ label = 'StackedCityInput', onValueChange }: StackedCityInputProps) {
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

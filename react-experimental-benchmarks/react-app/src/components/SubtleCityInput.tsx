import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtleCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleCityInput({ label = 'SubtleCityInput', onValueChange }: SubtleCityInputProps) {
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

import { useState } from 'react';
import { TextField } from '@mui/material';

export interface InlineCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineCityInput({ label = 'InlineCityInput', onValueChange }: InlineCityInputProps) {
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

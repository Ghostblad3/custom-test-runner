import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SoftPasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftPasswordInput({ label = 'SoftPasswordInput', onValueChange }: SoftPasswordInputProps) {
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

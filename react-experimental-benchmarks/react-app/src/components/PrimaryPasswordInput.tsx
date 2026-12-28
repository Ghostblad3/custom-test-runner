import { useState } from 'react';
import { TextField } from '@mui/material';

export interface PrimaryPasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryPasswordInput({ label = 'PrimaryPasswordInput', onValueChange }: PrimaryPasswordInputProps) {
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

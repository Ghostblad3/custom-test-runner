import { useState } from 'react';
import { TextField } from '@mui/material';

export interface LargeZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeZipInput({ label = 'LargeZipInput', onValueChange }: LargeZipInputProps) {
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

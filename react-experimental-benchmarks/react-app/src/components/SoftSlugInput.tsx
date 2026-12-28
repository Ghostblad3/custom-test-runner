import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SoftSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftSlugInput({ label = 'SoftSlugInput', onValueChange }: SoftSlugInputProps) {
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

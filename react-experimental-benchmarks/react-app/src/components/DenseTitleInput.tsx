import { useState } from 'react';
import { TextField } from '@mui/material';

export interface DenseTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseTitleInput({ label = 'DenseTitleInput', onValueChange }: DenseTitleInputProps) {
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

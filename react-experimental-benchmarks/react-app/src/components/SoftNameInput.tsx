import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SoftNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftNameInput({ label = 'SoftNameInput', onValueChange }: SoftNameInputProps) {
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

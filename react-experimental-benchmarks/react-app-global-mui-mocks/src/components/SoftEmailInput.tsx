import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SoftEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftEmailInput({ label = 'SoftEmailInput', onValueChange }: SoftEmailInputProps) {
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

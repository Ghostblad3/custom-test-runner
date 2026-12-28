import { useState } from 'react';
import { TextField } from '@mui/material';

export interface PrimaryPhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryPhoneInput({ label = 'PrimaryPhoneInput', onValueChange }: PrimaryPhoneInputProps) {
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

import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SoftPhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftPhoneInput({ label = 'SoftPhoneInput', onValueChange }: SoftPhoneInputProps) {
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

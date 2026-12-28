import { useState } from 'react';
import { TextField } from '@mui/material';

export interface StackedPhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedPhoneInput({ label = 'StackedPhoneInput', onValueChange }: StackedPhoneInputProps) {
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

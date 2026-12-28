import { useState } from 'react';
import { TextField } from '@mui/material';

export interface FloatingPhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingPhoneInput({ label = 'FloatingPhoneInput', onValueChange }: FloatingPhoneInputProps) {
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

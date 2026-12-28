import { useState } from 'react';
import { TextField } from '@mui/material';

export interface BorderedPhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedPhoneInput({ label = 'BorderedPhoneInput', onValueChange }: BorderedPhoneInputProps) {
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

import { useState } from 'react';
import { TextField } from '@mui/material';

export interface BorderedPasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedPasswordInput({ label = 'BorderedPasswordInput', onValueChange }: BorderedPasswordInputProps) {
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

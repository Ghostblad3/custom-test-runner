import { useState } from 'react';
import { TextField } from '@mui/material';

export interface BorderedEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedEmailInput({ label = 'BorderedEmailInput', onValueChange }: BorderedEmailInputProps) {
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

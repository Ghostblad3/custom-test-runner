import { useState } from 'react';
import { TextField } from '@mui/material';

export interface BorderedUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedUrlInput({ label = 'BorderedUrlInput', onValueChange }: BorderedUrlInputProps) {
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

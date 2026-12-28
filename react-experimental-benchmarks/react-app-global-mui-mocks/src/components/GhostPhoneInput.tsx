import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostPhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostPhoneInput({ label = 'GhostPhoneInput', onValueChange }: GhostPhoneInputProps) {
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

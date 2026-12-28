import { useState } from 'react';
import { TextField } from '@mui/material';

export interface FloatingAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingAddressInput({ label = 'FloatingAddressInput', onValueChange }: FloatingAddressInputProps) {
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

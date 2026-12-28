import { useState } from 'react';
import { TextField } from '@mui/material';

export interface DenseAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseAddressInput({ label = 'DenseAddressInput', onValueChange }: DenseAddressInputProps) {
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

import { useState } from 'react';
import { TextField } from '@mui/material';

export interface StackedAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedAddressInput({ label = 'StackedAddressInput', onValueChange }: StackedAddressInputProps) {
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

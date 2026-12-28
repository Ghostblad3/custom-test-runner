import { useState } from 'react';
import { TextField } from '@mui/material';

export interface DenseUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseUsernameInput({ label = 'DenseUsernameInput', onValueChange }: DenseUsernameInputProps) {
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

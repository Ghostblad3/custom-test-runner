import { useState } from 'react';
import { TextField } from '@mui/material';

export interface DenseNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseNameInput({ label = 'DenseNameInput', onValueChange }: DenseNameInputProps) {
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

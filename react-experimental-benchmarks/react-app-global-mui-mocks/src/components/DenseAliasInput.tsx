import { useState } from 'react';
import { TextField } from '@mui/material';

export interface DenseAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseAliasInput({ label = 'DenseAliasInput', onValueChange }: DenseAliasInputProps) {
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

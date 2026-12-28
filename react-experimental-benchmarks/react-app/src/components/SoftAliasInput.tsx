import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SoftAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftAliasInput({ label = 'SoftAliasInput', onValueChange }: SoftAliasInputProps) {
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

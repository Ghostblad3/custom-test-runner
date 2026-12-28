import { useState } from 'react';
import { TextField } from '@mui/material';

export interface PrimaryAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryAliasInput({ label = 'PrimaryAliasInput', onValueChange }: PrimaryAliasInputProps) {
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

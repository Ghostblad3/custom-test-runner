import { useState } from 'react';
import { TextField } from '@mui/material';

export interface LargeAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeAliasInput({ label = 'LargeAliasInput', onValueChange }: LargeAliasInputProps) {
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

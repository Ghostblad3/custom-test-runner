import { useState } from 'react';
import { TextField } from '@mui/material';

export interface StackedAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedAliasInput({ label = 'StackedAliasInput', onValueChange }: StackedAliasInputProps) {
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

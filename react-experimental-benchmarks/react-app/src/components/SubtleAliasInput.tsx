import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtleAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleAliasInput({ label = 'SubtleAliasInput', onValueChange }: SubtleAliasInputProps) {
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

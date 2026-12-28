import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostAliasInput({ label = 'GhostAliasInput', onValueChange }: GhostAliasInputProps) {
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

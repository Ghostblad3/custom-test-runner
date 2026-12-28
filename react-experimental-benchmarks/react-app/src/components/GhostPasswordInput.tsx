import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostPasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostPasswordInput({ label = 'GhostPasswordInput', onValueChange }: GhostPasswordInputProps) {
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

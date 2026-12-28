import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostNameInput({ label = 'GhostNameInput', onValueChange }: GhostNameInputProps) {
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

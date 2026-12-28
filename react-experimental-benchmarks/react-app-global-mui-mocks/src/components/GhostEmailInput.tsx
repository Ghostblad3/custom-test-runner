import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostEmailInput({ label = 'GhostEmailInput', onValueChange }: GhostEmailInputProps) {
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

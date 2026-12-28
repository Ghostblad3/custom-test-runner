import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostUrlInput({ label = 'GhostUrlInput', onValueChange }: GhostUrlInputProps) {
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

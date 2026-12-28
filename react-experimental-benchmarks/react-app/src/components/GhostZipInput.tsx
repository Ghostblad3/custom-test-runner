import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostZipInput({ label = 'GhostZipInput', onValueChange }: GhostZipInputProps) {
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

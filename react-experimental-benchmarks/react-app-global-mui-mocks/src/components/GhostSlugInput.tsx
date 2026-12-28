import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostSlugInput({ label = 'GhostSlugInput', onValueChange }: GhostSlugInputProps) {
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

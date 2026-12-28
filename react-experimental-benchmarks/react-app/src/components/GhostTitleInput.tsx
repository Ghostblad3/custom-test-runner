import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostTitleInput({ label = 'GhostTitleInput', onValueChange }: GhostTitleInputProps) {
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

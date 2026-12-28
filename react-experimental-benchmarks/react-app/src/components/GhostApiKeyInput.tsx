import { useState } from 'react';
import { TextField } from '@mui/material';

export interface GhostApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostApiKeyInput({ label = 'GhostApiKeyInput', onValueChange }: GhostApiKeyInputProps) {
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

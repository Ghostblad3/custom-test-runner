import { useState } from 'react';
import { TextField } from '@mui/material';

export interface FloatingApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingApiKeyInput({ label = 'FloatingApiKeyInput', onValueChange }: FloatingApiKeyInputProps) {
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

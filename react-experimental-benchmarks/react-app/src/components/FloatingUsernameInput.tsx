import { useState } from 'react';
import { TextField } from '@mui/material';

export interface FloatingUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingUsernameInput({ label = 'FloatingUsernameInput', onValueChange }: FloatingUsernameInputProps) {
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

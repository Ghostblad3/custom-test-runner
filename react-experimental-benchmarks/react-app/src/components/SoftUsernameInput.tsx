import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SoftUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftUsernameInput({ label = 'SoftUsernameInput', onValueChange }: SoftUsernameInputProps) {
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

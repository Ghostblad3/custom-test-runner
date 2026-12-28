import { useState } from 'react';
import { TextField } from '@mui/material';

export interface StackedUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedUsernameInput({ label = 'StackedUsernameInput', onValueChange }: StackedUsernameInputProps) {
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

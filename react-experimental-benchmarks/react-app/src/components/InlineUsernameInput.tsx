import { useState } from 'react';
import { TextField } from '@mui/material';

export interface InlineUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineUsernameInput({ label = 'InlineUsernameInput', onValueChange }: InlineUsernameInputProps) {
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

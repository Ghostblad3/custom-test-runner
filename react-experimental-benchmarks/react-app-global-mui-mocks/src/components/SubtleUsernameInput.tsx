import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtleUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleUsernameInput({ label = 'SubtleUsernameInput', onValueChange }: SubtleUsernameInputProps) {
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

import { useState } from 'react';
import { TextField } from '@mui/material';

export interface LargeUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeUsernameInput({ label = 'LargeUsernameInput', onValueChange }: LargeUsernameInputProps) {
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

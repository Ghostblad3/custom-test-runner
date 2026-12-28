import { useState } from 'react';
import { TextField } from '@mui/material';

export interface StackedPasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedPasswordInput({ label = 'StackedPasswordInput', onValueChange }: StackedPasswordInputProps) {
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

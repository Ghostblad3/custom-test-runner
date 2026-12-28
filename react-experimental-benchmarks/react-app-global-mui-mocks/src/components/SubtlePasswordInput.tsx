import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtlePasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtlePasswordInput({ label = 'SubtlePasswordInput', onValueChange }: SubtlePasswordInputProps) {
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

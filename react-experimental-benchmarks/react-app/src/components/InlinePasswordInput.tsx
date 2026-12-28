import { useState } from 'react';
import { TextField } from '@mui/material';

export interface InlinePasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlinePasswordInput({ label = 'InlinePasswordInput', onValueChange }: InlinePasswordInputProps) {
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

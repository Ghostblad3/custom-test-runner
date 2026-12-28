import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtleEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleEmailInput({ label = 'SubtleEmailInput', onValueChange }: SubtleEmailInputProps) {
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

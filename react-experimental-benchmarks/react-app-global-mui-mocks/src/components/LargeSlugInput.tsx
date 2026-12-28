import { useState } from 'react';
import { TextField } from '@mui/material';

export interface LargeSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeSlugInput({ label = 'LargeSlugInput', onValueChange }: LargeSlugInputProps) {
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

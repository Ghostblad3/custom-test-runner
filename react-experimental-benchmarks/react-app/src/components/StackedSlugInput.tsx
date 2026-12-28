import { useState } from 'react';
import { TextField } from '@mui/material';

export interface StackedSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedSlugInput({ label = 'StackedSlugInput', onValueChange }: StackedSlugInputProps) {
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

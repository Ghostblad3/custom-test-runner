import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtleSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleSlugInput({ label = 'SubtleSlugInput', onValueChange }: SubtleSlugInputProps) {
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

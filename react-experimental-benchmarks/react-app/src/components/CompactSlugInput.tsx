import { useState } from 'react';
import { TextField } from '@mui/material';

export interface CompactSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactSlugInput({ label = 'CompactSlugInput', onValueChange }: CompactSlugInputProps) {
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

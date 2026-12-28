import { useState } from 'react';
import { TextField } from '@mui/material';

export interface CompactEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactEmailInput({ label = 'CompactEmailInput', onValueChange }: CompactEmailInputProps) {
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

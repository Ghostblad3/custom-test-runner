import { useState } from 'react';
import { TextField } from '@mui/material';

export interface InlineUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineUrlInput({ label = 'InlineUrlInput', onValueChange }: InlineUrlInputProps) {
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

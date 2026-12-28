import { useState } from 'react';
import { TextField } from '@mui/material';

export interface InlineZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineZipInput({ label = 'InlineZipInput', onValueChange }: InlineZipInputProps) {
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

import { useState } from 'react';
import { TextField } from '@mui/material';

export interface InlineTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineTitleInput({ label = 'InlineTitleInput', onValueChange }: InlineTitleInputProps) {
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

import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtleTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleTitleInput({ label = 'SubtleTitleInput', onValueChange }: SubtleTitleInputProps) {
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

import { useState } from 'react';
import { TextField } from '@mui/material';

export interface LargeTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeTitleInput({ label = 'LargeTitleInput', onValueChange }: LargeTitleInputProps) {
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

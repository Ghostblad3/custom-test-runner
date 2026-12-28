import { useState } from 'react';
import { TextField } from '@mui/material';

export interface FloatingTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingTitleInput({ label = 'FloatingTitleInput', onValueChange }: FloatingTitleInputProps) {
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

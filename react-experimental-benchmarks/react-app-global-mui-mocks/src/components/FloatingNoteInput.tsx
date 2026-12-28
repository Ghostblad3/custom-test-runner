import { useState } from 'react';
import { TextField } from '@mui/material';

export interface FloatingNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingNoteInput({ label = 'FloatingNoteInput', onValueChange }: FloatingNoteInputProps) {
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

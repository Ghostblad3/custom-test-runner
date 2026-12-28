import { useState } from 'react';
import { TextField } from '@mui/material';

export interface DenseNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseNoteInput({ label = 'DenseNoteInput', onValueChange }: DenseNoteInputProps) {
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

import { useState } from 'react';
import { TextField } from '@mui/material';

export interface StackedNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedNoteInput({ label = 'StackedNoteInput', onValueChange }: StackedNoteInputProps) {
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

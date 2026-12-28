import { useState } from 'react';
import { TextField } from '@mui/material';

export interface PrimaryNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryNoteInput({ label = 'PrimaryNoteInput', onValueChange }: PrimaryNoteInputProps) {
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

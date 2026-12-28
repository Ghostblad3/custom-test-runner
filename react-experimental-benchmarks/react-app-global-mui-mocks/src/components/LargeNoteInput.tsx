import { useState } from 'react';
import { TextField } from '@mui/material';

export interface LargeNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeNoteInput({ label = 'LargeNoteInput', onValueChange }: LargeNoteInputProps) {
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

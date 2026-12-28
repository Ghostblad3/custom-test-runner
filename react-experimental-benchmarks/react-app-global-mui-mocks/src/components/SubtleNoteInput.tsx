import { useState } from 'react';
import { TextField } from '@mui/material';

export interface SubtleNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleNoteInput({ label = 'SubtleNoteInput', onValueChange }: SubtleNoteInputProps) {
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

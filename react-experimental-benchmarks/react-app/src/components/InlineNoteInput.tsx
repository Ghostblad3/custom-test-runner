import { useState } from 'react';
import { TextField } from '@mui/material';

export interface InlineNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineNoteInput({ label = 'InlineNoteInput', onValueChange }: InlineNoteInputProps) {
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

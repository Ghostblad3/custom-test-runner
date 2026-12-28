import { useState } from 'react';
import { TextField } from '@mui/material';

export interface BorderedNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedNoteInput({ label = 'BorderedNoteInput', onValueChange }: BorderedNoteInputProps) {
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

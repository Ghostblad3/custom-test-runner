import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0497 } from '../barrel-components';

export interface PrimaryNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryNoteInput({ label = 'PrimaryNoteInput', onValueChange }: PrimaryNoteInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0497 />
      {(
    <TextField
      label={label}
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        onValueChange?.(e.target.value);
      }}
    />
  )}
    </>
  );
}

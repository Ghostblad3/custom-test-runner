import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0763 } from '../barrel-components';

export interface SoftNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftNoteInput({ label = 'SoftNoteInput', onValueChange }: SoftNoteInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0763 />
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

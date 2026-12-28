import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0035 } from '../barrel-components';

export interface CompactNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactNoteInput({ label = 'CompactNoteInput', onValueChange }: CompactNoteInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0035 />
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

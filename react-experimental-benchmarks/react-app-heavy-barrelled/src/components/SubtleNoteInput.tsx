import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0267 } from '../barrel-components';

export interface SubtleNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleNoteInput({ label = 'SubtleNoteInput', onValueChange }: SubtleNoteInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0267 />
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

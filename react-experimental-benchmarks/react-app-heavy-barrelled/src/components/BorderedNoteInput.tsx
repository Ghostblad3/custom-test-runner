import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0685 } from '../barrel-components';

export interface BorderedNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedNoteInput({ label = 'BorderedNoteInput', onValueChange }: BorderedNoteInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0685 />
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

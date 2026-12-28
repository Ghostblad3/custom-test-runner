import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0312 } from '../barrel-components';

export interface DenseNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseNoteInput({ label = 'DenseNoteInput', onValueChange }: DenseNoteInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0312 />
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

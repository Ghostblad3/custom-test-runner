import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0797 } from '../barrel-components';

export interface FloatingNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingNoteInput({ label = 'FloatingNoteInput', onValueChange }: FloatingNoteInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0797 />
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

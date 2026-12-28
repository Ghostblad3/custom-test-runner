import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0225 } from '../barrel-components';

export interface GhostNoteInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostNoteInput({ label = 'GhostNoteInput', onValueChange }: GhostNoteInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0225 />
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

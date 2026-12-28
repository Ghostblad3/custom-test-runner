import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0762 } from '../barrel-components';

export interface GhostPasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostPasswordInput({ label = 'GhostPasswordInput', onValueChange }: GhostPasswordInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0762 />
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

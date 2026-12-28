import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0997 } from '../barrel-components';

export interface GhostNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostNameInput({ label = 'GhostNameInput', onValueChange }: GhostNameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0997 />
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

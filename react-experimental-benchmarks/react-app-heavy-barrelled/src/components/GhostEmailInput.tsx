import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0328 } from '../barrel-components';

export interface GhostEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostEmailInput({ label = 'GhostEmailInput', onValueChange }: GhostEmailInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0328 />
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

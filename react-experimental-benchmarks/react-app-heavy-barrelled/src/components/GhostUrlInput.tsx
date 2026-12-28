import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0327 } from '../barrel-components';

export interface GhostUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostUrlInput({ label = 'GhostUrlInput', onValueChange }: GhostUrlInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0327 />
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

import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0279 } from '../barrel-components';

export interface GhostZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostZipInput({ label = 'GhostZipInput', onValueChange }: GhostZipInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0279 />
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

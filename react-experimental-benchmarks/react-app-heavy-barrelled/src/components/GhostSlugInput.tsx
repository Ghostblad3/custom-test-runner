import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0898 } from '../barrel-components';

export interface GhostSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostSlugInput({ label = 'GhostSlugInput', onValueChange }: GhostSlugInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0898 />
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

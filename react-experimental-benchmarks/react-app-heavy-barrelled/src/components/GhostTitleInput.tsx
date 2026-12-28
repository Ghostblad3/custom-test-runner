import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0502 } from '../barrel-components';

export interface GhostTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostTitleInput({ label = 'GhostTitleInput', onValueChange }: GhostTitleInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0502 />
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

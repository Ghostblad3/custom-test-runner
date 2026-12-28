import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0302 } from '../barrel-components';

export interface GhostUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostUsernameInput({ label = 'GhostUsernameInput', onValueChange }: GhostUsernameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0302 />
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

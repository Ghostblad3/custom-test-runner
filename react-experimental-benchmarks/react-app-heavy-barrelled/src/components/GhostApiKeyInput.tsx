import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0208 } from '../barrel-components';

export interface GhostApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostApiKeyInput({ label = 'GhostApiKeyInput', onValueChange }: GhostApiKeyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0208 />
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

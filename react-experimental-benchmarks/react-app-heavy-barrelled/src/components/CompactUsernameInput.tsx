import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0856 } from '../barrel-components';

export interface CompactUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactUsernameInput({ label = 'CompactUsernameInput', onValueChange }: CompactUsernameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0856 />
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

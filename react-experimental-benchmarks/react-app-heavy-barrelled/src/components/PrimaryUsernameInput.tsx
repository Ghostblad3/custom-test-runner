import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0248 } from '../barrel-components';

export interface PrimaryUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryUsernameInput({ label = 'PrimaryUsernameInput', onValueChange }: PrimaryUsernameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0248 />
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

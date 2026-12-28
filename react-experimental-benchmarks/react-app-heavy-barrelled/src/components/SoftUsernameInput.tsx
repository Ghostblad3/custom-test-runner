import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0452 } from '../barrel-components';

export interface SoftUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftUsernameInput({ label = 'SoftUsernameInput', onValueChange }: SoftUsernameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0452 />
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

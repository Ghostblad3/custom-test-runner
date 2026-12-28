import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0259 } from '../barrel-components';

export interface LargeUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeUsernameInput({ label = 'LargeUsernameInput', onValueChange }: LargeUsernameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0259 />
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

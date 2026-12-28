import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0501 } from '../barrel-components';

export interface BorderedUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedUsernameInput({ label = 'BorderedUsernameInput', onValueChange }: BorderedUsernameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0501 />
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

import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0946 } from '../barrel-components';

export interface BorderedPasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedPasswordInput({ label = 'BorderedPasswordInput', onValueChange }: BorderedPasswordInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0946 />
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

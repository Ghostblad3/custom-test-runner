import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0119 } from '../barrel-components';

export interface BorderedEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedEmailInput({ label = 'BorderedEmailInput', onValueChange }: BorderedEmailInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0119 />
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

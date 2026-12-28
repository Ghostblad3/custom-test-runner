import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0901 } from '../barrel-components';

export interface BorderedPhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedPhoneInput({ label = 'BorderedPhoneInput', onValueChange }: BorderedPhoneInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0901 />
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

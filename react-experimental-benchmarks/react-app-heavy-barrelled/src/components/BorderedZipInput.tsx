import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0382 } from '../barrel-components';

export interface BorderedZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedZipInput({ label = 'BorderedZipInput', onValueChange }: BorderedZipInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0382 />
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

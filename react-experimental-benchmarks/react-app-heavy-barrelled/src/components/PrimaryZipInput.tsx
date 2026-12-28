import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0571 } from '../barrel-components';

export interface PrimaryZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryZipInput({ label = 'PrimaryZipInput', onValueChange }: PrimaryZipInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0571 />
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

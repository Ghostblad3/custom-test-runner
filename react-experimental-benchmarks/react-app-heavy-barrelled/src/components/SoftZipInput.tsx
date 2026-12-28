import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0948 } from '../barrel-components';

export interface SoftZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftZipInput({ label = 'SoftZipInput', onValueChange }: SoftZipInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0948 />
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

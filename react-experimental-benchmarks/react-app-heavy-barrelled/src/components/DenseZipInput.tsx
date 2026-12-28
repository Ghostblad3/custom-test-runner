import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0656 } from '../barrel-components';

export interface DenseZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseZipInput({ label = 'DenseZipInput', onValueChange }: DenseZipInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0656 />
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

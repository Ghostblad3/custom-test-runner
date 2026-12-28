import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0359 } from '../barrel-components';

export interface DenseUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseUrlInput({ label = 'DenseUrlInput', onValueChange }: DenseUrlInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0359 />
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

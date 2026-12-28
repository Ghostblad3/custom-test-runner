import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0189 } from '../barrel-components';

export interface StackedZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedZipInput({ label = 'StackedZipInput', onValueChange }: StackedZipInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0189 />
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

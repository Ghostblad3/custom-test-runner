import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0133 } from '../barrel-components';

export interface DenseCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseCityInput({ label = 'DenseCityInput', onValueChange }: DenseCityInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0133 />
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

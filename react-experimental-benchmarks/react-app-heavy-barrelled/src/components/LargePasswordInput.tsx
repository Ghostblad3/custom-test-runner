import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0910 } from '../barrel-components';

export interface LargePasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargePasswordInput({ label = 'LargePasswordInput', onValueChange }: LargePasswordInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0910 />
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

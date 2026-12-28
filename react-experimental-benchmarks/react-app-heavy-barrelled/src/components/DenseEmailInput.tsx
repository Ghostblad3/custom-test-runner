import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0385 } from '../barrel-components';

export interface DenseEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseEmailInput({ label = 'DenseEmailInput', onValueChange }: DenseEmailInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0385 />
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

import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0629 } from '../barrel-components';

export interface DensePasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DensePasswordInput({ label = 'DensePasswordInput', onValueChange }: DensePasswordInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0629 />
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

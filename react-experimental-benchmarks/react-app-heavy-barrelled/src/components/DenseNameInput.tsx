import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0227 } from '../barrel-components';

export interface DenseNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseNameInput({ label = 'DenseNameInput', onValueChange }: DenseNameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0227 />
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

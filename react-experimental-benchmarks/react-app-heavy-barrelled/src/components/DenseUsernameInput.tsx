import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0502 } from '../barrel-components';

export interface DenseUsernameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseUsernameInput({ label = 'DenseUsernameInput', onValueChange }: DenseUsernameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0502 />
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

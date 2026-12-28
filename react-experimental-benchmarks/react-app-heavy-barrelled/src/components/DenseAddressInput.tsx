import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0698 } from '../barrel-components';

export interface DenseAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseAddressInput({ label = 'DenseAddressInput', onValueChange }: DenseAddressInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0698 />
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

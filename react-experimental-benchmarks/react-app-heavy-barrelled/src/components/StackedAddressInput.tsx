import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0950 } from '../barrel-components';

export interface StackedAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedAddressInput({ label = 'StackedAddressInput', onValueChange }: StackedAddressInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0950 />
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

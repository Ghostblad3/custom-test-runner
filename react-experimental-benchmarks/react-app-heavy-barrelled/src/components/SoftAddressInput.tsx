import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0712 } from '../barrel-components';

export interface SoftAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftAddressInput({ label = 'SoftAddressInput', onValueChange }: SoftAddressInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0712 />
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

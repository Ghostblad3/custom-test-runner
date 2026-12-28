import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0970 } from '../barrel-components';

export interface FloatingAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingAddressInput({ label = 'FloatingAddressInput', onValueChange }: FloatingAddressInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0970 />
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

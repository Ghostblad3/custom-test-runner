import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0334 } from '../barrel-components';

export interface LargeAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeAddressInput({ label = 'LargeAddressInput', onValueChange }: LargeAddressInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0334 />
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

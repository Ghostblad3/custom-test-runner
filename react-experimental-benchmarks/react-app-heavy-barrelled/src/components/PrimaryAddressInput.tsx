import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0480 } from '../barrel-components';

export interface PrimaryAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryAddressInput({ label = 'PrimaryAddressInput', onValueChange }: PrimaryAddressInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0480 />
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

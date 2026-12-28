import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0522 } from '../barrel-components';

export interface SubtleAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleAddressInput({ label = 'SubtleAddressInput', onValueChange }: SubtleAddressInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0522 />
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

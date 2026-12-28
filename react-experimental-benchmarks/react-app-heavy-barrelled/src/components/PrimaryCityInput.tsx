import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0674 } from '../barrel-components';

export interface PrimaryCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryCityInput({ label = 'PrimaryCityInput', onValueChange }: PrimaryCityInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0674 />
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

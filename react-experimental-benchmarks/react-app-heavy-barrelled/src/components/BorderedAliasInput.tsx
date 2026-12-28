import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0396 } from '../barrel-components';

export interface BorderedAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedAliasInput({ label = 'BorderedAliasInput', onValueChange }: BorderedAliasInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0396 />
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

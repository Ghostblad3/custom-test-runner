import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0013 } from '../barrel-components';

export interface LargeAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeAliasInput({ label = 'LargeAliasInput', onValueChange }: LargeAliasInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0013 />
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

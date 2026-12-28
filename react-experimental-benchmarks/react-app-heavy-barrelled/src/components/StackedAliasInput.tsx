import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0382 } from '../barrel-components';

export interface StackedAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedAliasInput({ label = 'StackedAliasInput', onValueChange }: StackedAliasInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0382 />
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

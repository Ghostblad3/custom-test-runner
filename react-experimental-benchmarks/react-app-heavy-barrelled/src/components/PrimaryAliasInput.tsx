import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0293 } from '../barrel-components';

export interface PrimaryAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryAliasInput({ label = 'PrimaryAliasInput', onValueChange }: PrimaryAliasInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0293 />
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

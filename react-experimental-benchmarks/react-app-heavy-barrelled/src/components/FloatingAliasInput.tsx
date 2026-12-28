import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0583 } from '../barrel-components';

export interface FloatingAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingAliasInput({ label = 'FloatingAliasInput', onValueChange }: FloatingAliasInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0583 />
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

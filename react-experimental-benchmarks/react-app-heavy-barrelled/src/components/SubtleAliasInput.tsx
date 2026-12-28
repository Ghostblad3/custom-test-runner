import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0131 } from '../barrel-components';

export interface SubtleAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleAliasInput({ label = 'SubtleAliasInput', onValueChange }: SubtleAliasInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0131 />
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

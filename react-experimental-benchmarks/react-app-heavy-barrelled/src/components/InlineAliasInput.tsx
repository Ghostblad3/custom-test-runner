import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0768 } from '../barrel-components';

export interface InlineAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineAliasInput({ label = 'InlineAliasInput', onValueChange }: InlineAliasInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0768 />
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

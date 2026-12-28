import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0471 } from '../barrel-components';

export interface CompactAliasInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactAliasInput({ label = 'CompactAliasInput', onValueChange }: CompactAliasInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0471 />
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

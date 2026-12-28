import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0889 } from '../barrel-components';

export interface InlineAddressInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineAddressInput({ label = 'InlineAddressInput', onValueChange }: InlineAddressInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0889 />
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

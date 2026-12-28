import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0947 } from '../barrel-components';

export interface PrimaryApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryApiKeyInput({ label = 'PrimaryApiKeyInput', onValueChange }: PrimaryApiKeyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0947 />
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

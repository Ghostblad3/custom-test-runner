import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0540 } from '../barrel-components';

export interface DenseApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseApiKeyInput({ label = 'DenseApiKeyInput', onValueChange }: DenseApiKeyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0540 />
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

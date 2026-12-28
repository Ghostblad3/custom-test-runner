import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0716 } from '../barrel-components';

export interface InlineUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineUrlInput({ label = 'InlineUrlInput', onValueChange }: InlineUrlInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0716 />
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

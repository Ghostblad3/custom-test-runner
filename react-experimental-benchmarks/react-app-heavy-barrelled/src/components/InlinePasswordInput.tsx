import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0004 } from '../barrel-components';

export interface InlinePasswordInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlinePasswordInput({ label = 'InlinePasswordInput', onValueChange }: InlinePasswordInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0004 />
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

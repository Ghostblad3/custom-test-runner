import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0053 } from '../barrel-components';

export interface LargeSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeSlugInput({ label = 'LargeSlugInput', onValueChange }: LargeSlugInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0053 />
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

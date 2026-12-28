import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0982 } from '../barrel-components';

export interface InlineZipInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineZipInput({ label = 'InlineZipInput', onValueChange }: InlineZipInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0982 />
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

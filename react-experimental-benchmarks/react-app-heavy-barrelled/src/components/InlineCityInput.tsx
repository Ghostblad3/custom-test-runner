import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0807 } from '../barrel-components';

export interface InlineCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineCityInput({ label = 'InlineCityInput', onValueChange }: InlineCityInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0807 />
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

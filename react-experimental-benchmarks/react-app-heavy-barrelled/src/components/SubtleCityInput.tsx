import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0210 } from '../barrel-components';

export interface SubtleCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleCityInput({ label = 'SubtleCityInput', onValueChange }: SubtleCityInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0210 />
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

import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0153 } from '../barrel-components';

export interface BorderedSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedSlugInput({ label = 'BorderedSlugInput', onValueChange }: BorderedSlugInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0153 />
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

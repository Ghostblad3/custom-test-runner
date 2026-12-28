import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0827 } from '../barrel-components';

export interface BorderedTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedTitleInput({ label = 'BorderedTitleInput', onValueChange }: BorderedTitleInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0827 />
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

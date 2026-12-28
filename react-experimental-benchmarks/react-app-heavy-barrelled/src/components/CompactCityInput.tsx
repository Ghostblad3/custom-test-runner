import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0096 } from '../barrel-components';

export interface CompactCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactCityInput({ label = 'CompactCityInput', onValueChange }: CompactCityInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0096 />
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

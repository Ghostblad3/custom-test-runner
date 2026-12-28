import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0994 } from '../barrel-components';

export interface SoftCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftCityInput({ label = 'SoftCityInput', onValueChange }: SoftCityInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0994 />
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

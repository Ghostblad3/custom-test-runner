import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0246 } from '../barrel-components';

export interface FloatingCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingCityInput({ label = 'FloatingCityInput', onValueChange }: FloatingCityInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0246 />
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

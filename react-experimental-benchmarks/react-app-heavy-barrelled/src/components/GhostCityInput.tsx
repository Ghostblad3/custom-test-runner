import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0657 } from '../barrel-components';

export interface GhostCityInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostCityInput({ label = 'GhostCityInput', onValueChange }: GhostCityInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0657 />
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

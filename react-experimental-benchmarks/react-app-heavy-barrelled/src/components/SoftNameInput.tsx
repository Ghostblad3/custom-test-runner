import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0505 } from '../barrel-components';

export interface SoftNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftNameInput({ label = 'SoftNameInput', onValueChange }: SoftNameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0505 />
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

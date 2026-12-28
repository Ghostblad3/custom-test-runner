import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0607 } from '../barrel-components';

export interface DenseTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseTitleInput({ label = 'DenseTitleInput', onValueChange }: DenseTitleInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0607 />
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

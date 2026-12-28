import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0916 } from '../barrel-components';

export interface DenseSlugInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function DenseSlugInput({ label = 'DenseSlugInput', onValueChange }: DenseSlugInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0916 />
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

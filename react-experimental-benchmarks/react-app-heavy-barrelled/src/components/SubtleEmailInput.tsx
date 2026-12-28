import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0324 } from '../barrel-components';

export interface SubtleEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleEmailInput({ label = 'SubtleEmailInput', onValueChange }: SubtleEmailInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0324 />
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

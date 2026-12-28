import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0400 } from '../barrel-components';

export interface StackedNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedNameInput({ label = 'StackedNameInput', onValueChange }: StackedNameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0400 />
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

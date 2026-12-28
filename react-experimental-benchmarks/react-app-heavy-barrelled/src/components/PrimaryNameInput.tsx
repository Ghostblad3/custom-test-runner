import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0541 } from '../barrel-components';

export interface PrimaryNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryNameInput({ label = 'PrimaryNameInput', onValueChange }: PrimaryNameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0541 />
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

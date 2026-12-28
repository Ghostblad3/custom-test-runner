import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0779 } from '../barrel-components';

export interface SoftTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftTitleInput({ label = 'SoftTitleInput', onValueChange }: SoftTitleInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0779 />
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

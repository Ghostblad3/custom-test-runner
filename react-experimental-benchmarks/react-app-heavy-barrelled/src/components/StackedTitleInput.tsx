import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0259 } from '../barrel-components';

export interface StackedTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedTitleInput({ label = 'StackedTitleInput', onValueChange }: StackedTitleInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0259 />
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

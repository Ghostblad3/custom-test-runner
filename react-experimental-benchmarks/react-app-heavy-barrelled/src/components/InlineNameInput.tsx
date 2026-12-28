import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0420 } from '../barrel-components';

export interface InlineNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineNameInput({ label = 'InlineNameInput', onValueChange }: InlineNameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0420 />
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

import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0870 } from '../barrel-components';

export interface SubtleNameInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtleNameInput({ label = 'SubtleNameInput', onValueChange }: SubtleNameInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0870 />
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

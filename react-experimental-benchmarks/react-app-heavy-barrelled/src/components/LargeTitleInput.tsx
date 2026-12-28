import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0688 } from '../barrel-components';

export interface LargeTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeTitleInput({ label = 'LargeTitleInput', onValueChange }: LargeTitleInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0688 />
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

import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0105 } from '../barrel-components';

export interface FloatingEmailInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function FloatingEmailInput({ label = 'FloatingEmailInput', onValueChange }: FloatingEmailInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0105 />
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

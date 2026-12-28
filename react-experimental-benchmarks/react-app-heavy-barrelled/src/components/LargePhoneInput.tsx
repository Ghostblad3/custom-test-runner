import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0487 } from '../barrel-components';

export interface LargePhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargePhoneInput({ label = 'LargePhoneInput', onValueChange }: LargePhoneInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0487 />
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

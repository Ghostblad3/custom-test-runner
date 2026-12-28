import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0902 } from '../barrel-components';

export interface PrimaryPhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function PrimaryPhoneInput({ label = 'PrimaryPhoneInput', onValueChange }: PrimaryPhoneInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0902 />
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

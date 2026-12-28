import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0821 } from '../barrel-components';

export interface InlinePhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlinePhoneInput({ label = 'InlinePhoneInput', onValueChange }: InlinePhoneInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0821 />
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

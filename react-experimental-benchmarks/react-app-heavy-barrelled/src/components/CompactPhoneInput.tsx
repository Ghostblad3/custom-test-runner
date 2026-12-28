import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0781 } from '../barrel-components';

export interface CompactPhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactPhoneInput({ label = 'CompactPhoneInput', onValueChange }: CompactPhoneInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0781 />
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

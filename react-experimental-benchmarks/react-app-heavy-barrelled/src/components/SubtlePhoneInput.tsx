import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0660 } from '../barrel-components';

export interface SubtlePhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SubtlePhoneInput({ label = 'SubtlePhoneInput', onValueChange }: SubtlePhoneInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0660 />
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

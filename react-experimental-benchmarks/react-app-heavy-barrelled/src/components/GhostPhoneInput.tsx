import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0820 } from '../barrel-components';

export interface GhostPhoneInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function GhostPhoneInput({ label = 'GhostPhoneInput', onValueChange }: GhostPhoneInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0820 />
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

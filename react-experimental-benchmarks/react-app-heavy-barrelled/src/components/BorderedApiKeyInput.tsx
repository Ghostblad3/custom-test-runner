import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0454 } from '../barrel-components';

export interface BorderedApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedApiKeyInput({ label = 'BorderedApiKeyInput', onValueChange }: BorderedApiKeyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0454 />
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

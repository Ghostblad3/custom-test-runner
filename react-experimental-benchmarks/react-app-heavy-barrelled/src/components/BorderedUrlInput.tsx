import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0647 } from '../barrel-components';

export interface BorderedUrlInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedUrlInput({ label = 'BorderedUrlInput', onValueChange }: BorderedUrlInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0647 />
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

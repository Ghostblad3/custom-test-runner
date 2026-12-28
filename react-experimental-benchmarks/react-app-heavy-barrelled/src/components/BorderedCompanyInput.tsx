import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0049 } from '../barrel-components';

export interface BorderedCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function BorderedCompanyInput({ label = 'BorderedCompanyInput', onValueChange }: BorderedCompanyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0049 />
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

import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0508 } from '../barrel-components';

export interface LargeCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeCompanyInput({ label = 'LargeCompanyInput', onValueChange }: LargeCompanyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0508 />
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

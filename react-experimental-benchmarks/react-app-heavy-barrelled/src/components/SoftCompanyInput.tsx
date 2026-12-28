import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0872 } from '../barrel-components';

export interface SoftCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function SoftCompanyInput({ label = 'SoftCompanyInput', onValueChange }: SoftCompanyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0872 />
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

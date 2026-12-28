import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0736 } from '../barrel-components';

export interface InlineCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineCompanyInput({ label = 'InlineCompanyInput', onValueChange }: InlineCompanyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0736 />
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

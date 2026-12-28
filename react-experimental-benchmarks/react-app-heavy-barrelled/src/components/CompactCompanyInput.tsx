import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0388 } from '../barrel-components';

export interface CompactCompanyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactCompanyInput({ label = 'CompactCompanyInput', onValueChange }: CompactCompanyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0388 />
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

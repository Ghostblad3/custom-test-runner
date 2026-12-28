import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0067 } from '../barrel-components';

export interface CompactTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function CompactTitleInput({ label = 'CompactTitleInput', onValueChange }: CompactTitleInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0067 />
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

import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0347 } from '../barrel-components';

export interface InlineTitleInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function InlineTitleInput({ label = 'InlineTitleInput', onValueChange }: InlineTitleInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0347 />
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

import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0043 } from '../barrel-components';

export interface LargeApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function LargeApiKeyInput({ label = 'LargeApiKeyInput', onValueChange }: LargeApiKeyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0043 />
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

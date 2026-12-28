import { useState } from 'react';
import { TextField } from '@mui/material';
import { Heavy0645 } from '../barrel-components';

export interface StackedApiKeyInputProps {
  label?: string;
  onValueChange?: (value: string) => void;
}

export function StackedApiKeyInput({ label = 'StackedApiKeyInput', onValueChange }: StackedApiKeyInputProps) {
  const [value, setValue] = useState('');

  return (
    <>
      <Heavy0645 />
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

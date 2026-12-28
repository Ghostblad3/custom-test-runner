import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0408 } from '../barrel-components';

export interface InlineImportantCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlineImportantCheckbox({ label = 'InlineImportantCheckbox', defaultChecked = false, onChange }: InlineImportantCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0408 />
      {(
    <FormControlLabel
      label={label}
      control={
        <Checkbox
          checked={checked}
          onChange={(e) => {
            setChecked(e.target.checked);
            onChange?.(e.target.checked);
          }}
        />
      }
    />
  )}
    </>
  );
}

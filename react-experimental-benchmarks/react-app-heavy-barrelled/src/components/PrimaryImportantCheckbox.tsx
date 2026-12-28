import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0138 } from '../barrel-components';

export interface PrimaryImportantCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function PrimaryImportantCheckbox({ label = 'PrimaryImportantCheckbox', defaultChecked = false, onChange }: PrimaryImportantCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0138 />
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

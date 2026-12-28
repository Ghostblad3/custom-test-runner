import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0522 } from '../barrel-components';

export interface StackedImportantCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedImportantCheckbox({ label = 'StackedImportantCheckbox', defaultChecked = false, onChange }: StackedImportantCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0522 />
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

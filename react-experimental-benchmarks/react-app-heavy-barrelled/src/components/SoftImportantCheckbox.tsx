import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0962 } from '../barrel-components';

export interface SoftImportantCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftImportantCheckbox({ label = 'SoftImportantCheckbox', defaultChecked = false, onChange }: SoftImportantCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0962 />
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

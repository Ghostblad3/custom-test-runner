import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0907 } from '../barrel-components';

export interface LargeImportantCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargeImportantCheckbox({ label = 'LargeImportantCheckbox', defaultChecked = false, onChange }: LargeImportantCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0907 />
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

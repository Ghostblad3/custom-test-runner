import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0060 } from '../barrel-components';

export interface SoftArchivedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SoftArchivedCheckbox({ label = 'SoftArchivedCheckbox', defaultChecked = false, onChange }: SoftArchivedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0060 />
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

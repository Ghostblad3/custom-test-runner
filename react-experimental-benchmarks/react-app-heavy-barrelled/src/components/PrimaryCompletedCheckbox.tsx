import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0617 } from '../barrel-components';

export interface PrimaryCompletedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function PrimaryCompletedCheckbox({ label = 'PrimaryCompletedCheckbox', defaultChecked = false, onChange }: PrimaryCompletedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0617 />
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

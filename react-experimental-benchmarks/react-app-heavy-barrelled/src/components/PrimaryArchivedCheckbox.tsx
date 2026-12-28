import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0044 } from '../barrel-components';

export interface PrimaryArchivedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function PrimaryArchivedCheckbox({ label = 'PrimaryArchivedCheckbox', defaultChecked = false, onChange }: PrimaryArchivedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0044 />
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

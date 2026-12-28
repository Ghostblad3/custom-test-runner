import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0187 } from '../barrel-components';

export interface BorderedArchivedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function BorderedArchivedCheckbox({ label = 'BorderedArchivedCheckbox', defaultChecked = false, onChange }: BorderedArchivedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0187 />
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

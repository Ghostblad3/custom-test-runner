import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0262 } from '../barrel-components';

export interface SubtleArchivedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleArchivedCheckbox({ label = 'SubtleArchivedCheckbox', defaultChecked = false, onChange }: SubtleArchivedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0262 />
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

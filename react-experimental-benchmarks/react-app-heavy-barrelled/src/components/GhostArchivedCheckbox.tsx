import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0434 } from '../barrel-components';

export interface GhostArchivedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostArchivedCheckbox({ label = 'GhostArchivedCheckbox', defaultChecked = false, onChange }: GhostArchivedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0434 />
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

import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0055 } from '../barrel-components';

export interface FloatingArchivedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function FloatingArchivedCheckbox({ label = 'FloatingArchivedCheckbox', defaultChecked = false, onChange }: FloatingArchivedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0055 />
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

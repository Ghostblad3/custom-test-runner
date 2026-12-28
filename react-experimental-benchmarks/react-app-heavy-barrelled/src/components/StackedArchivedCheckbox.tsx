import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0203 } from '../barrel-components';

export interface StackedArchivedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function StackedArchivedCheckbox({ label = 'StackedArchivedCheckbox', defaultChecked = false, onChange }: StackedArchivedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0203 />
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

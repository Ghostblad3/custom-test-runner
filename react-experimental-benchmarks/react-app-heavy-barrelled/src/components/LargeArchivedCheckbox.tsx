import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0067 } from '../barrel-components';

export interface LargeArchivedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function LargeArchivedCheckbox({ label = 'LargeArchivedCheckbox', defaultChecked = false, onChange }: LargeArchivedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0067 />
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

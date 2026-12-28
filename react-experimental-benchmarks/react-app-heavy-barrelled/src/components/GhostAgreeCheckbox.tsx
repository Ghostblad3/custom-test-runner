import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0613 } from '../barrel-components';

export interface GhostAgreeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostAgreeCheckbox({ label = 'GhostAgreeCheckbox', defaultChecked = false, onChange }: GhostAgreeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0613 />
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

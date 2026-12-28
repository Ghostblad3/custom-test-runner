import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0558 } from '../barrel-components';

export interface GhostRememberMeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function GhostRememberMeCheckbox({ label = 'GhostRememberMeCheckbox', defaultChecked = false, onChange }: GhostRememberMeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0558 />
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

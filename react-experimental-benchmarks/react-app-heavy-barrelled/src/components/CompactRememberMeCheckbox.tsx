import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0653 } from '../barrel-components';

export interface CompactRememberMeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactRememberMeCheckbox({ label = 'CompactRememberMeCheckbox', defaultChecked = false, onChange }: CompactRememberMeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0653 />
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

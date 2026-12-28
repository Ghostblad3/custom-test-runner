import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0857 } from '../barrel-components';

export interface InlinePinnedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlinePinnedCheckbox({ label = 'InlinePinnedCheckbox', defaultChecked = false, onChange }: InlinePinnedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0857 />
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

import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0470 } from '../barrel-components';

export interface SubtleFlaggedCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SubtleFlaggedCheckbox({ label = 'SubtleFlaggedCheckbox', defaultChecked = false, onChange }: SubtleFlaggedCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0470 />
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

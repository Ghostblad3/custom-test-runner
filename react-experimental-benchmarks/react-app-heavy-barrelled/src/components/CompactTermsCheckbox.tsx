import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { Heavy0019 } from '../barrel-components';

export interface CompactTermsCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactTermsCheckbox({ label = 'CompactTermsCheckbox', defaultChecked = false, onChange }: CompactTermsCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <Heavy0019 />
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

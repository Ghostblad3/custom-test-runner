import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface CompactRememberMeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CompactRememberMeCheckbox({ label = 'CompactRememberMeCheckbox', defaultChecked = false, onChange }: CompactRememberMeCheckboxProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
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
  );
}

import { useState } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';

export interface InlineRememberMeCheckboxProps {
  label?: string;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function InlineRememberMeCheckbox({ label = 'InlineRememberMeCheckbox', defaultChecked = false, onChange }: InlineRememberMeCheckboxProps) {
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

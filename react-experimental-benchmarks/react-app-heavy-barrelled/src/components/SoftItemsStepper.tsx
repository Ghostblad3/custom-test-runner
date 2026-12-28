import { useState } from 'react';
import { Button, Stack, Typography } from '@mui/material';
import { Heavy0466 } from '../barrel-components';

export interface SoftItemsStepperProps {
  initial?: number;
  min?: number;
  max?: number;
}

export function SoftItemsStepper({ initial = 0, min = 0, max = 10 }: SoftItemsStepperProps) {
  const [value, setValue] = useState(() => Math.min(max, Math.max(min, initial)));

  return (
    <>
      <Heavy0466 />
      {(
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <Button aria-label="decrease" disabled={value <= min} onClick={() => setValue((v) => Math.max(min, v - 1))}>
        -
      </Button>
      <Typography aria-live="polite">{value}</Typography>
      <Button aria-label="increase" disabled={value >= max} onClick={() => setValue((v) => Math.min(max, v + 1))}>
        +
      </Button>
    </Stack>
  )}
    </>
  );
}

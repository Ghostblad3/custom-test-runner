import { LinearProgress, Stack, Typography } from '@mui/material';
import { Heavy0545 } from '../barrel-components';

export interface ProgressBarProps {
  value: number;
}

export function ProgressBar({ value }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <>
      <Heavy0545 />
      {(
    <Stack spacing={1}>
      <LinearProgress variant="determinate" value={clamped} aria-label="progress" />
      <Typography variant="body2">{clamped}%</Typography>
    </Stack>
  )}
    </>
  );
}

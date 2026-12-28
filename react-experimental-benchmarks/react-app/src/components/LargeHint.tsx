import { Typography } from '@mui/material';

export interface LargeHintProps {
  text?: string;
}

export function LargeHint({ text = 'LargeHint' }: LargeHintProps) {
  return <Typography>{text}</Typography>;
}

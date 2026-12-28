import { Typography } from '@mui/material';

export interface LargeHeadlineProps {
  text?: string;
}

export function LargeHeadline({ text = 'LargeHeadline' }: LargeHeadlineProps) {
  return <Typography>{text}</Typography>;
}

import { Typography } from '@mui/material';

export interface PrimaryHeadlineProps {
  text?: string;
}

export function PrimaryHeadline({ text = 'PrimaryHeadline' }: PrimaryHeadlineProps) {
  return <Typography>{text}</Typography>;
}

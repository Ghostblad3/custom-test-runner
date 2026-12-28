import { Typography } from '@mui/material';

export interface SoftHeadlineProps {
  text?: string;
}

export function SoftHeadline({ text = 'SoftHeadline' }: SoftHeadlineProps) {
  return <Typography>{text}</Typography>;
}

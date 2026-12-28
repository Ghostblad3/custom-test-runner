import { Typography } from '@mui/material';

export interface CompactHeadlineProps {
  text?: string;
}

export function CompactHeadline({ text = 'CompactHeadline' }: CompactHeadlineProps) {
  return <Typography>{text}</Typography>;
}

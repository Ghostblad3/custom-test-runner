import { Typography } from '@mui/material';

export interface StackedHeadlineProps {
  text?: string;
}

export function StackedHeadline({ text = 'StackedHeadline' }: StackedHeadlineProps) {
  return <Typography>{text}</Typography>;
}

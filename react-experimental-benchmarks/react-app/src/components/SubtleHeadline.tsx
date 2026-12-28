import { Typography } from '@mui/material';

export interface SubtleHeadlineProps {
  text?: string;
}

export function SubtleHeadline({ text = 'SubtleHeadline' }: SubtleHeadlineProps) {
  return <Typography>{text}</Typography>;
}

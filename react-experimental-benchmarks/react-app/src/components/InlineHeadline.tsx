import { Typography } from '@mui/material';

export interface InlineHeadlineProps {
  text?: string;
}

export function InlineHeadline({ text = 'InlineHeadline' }: InlineHeadlineProps) {
  return <Typography>{text}</Typography>;
}

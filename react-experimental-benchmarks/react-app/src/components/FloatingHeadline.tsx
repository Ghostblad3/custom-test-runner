import { Typography } from '@mui/material';

export interface FloatingHeadlineProps {
  text?: string;
}

export function FloatingHeadline({ text = 'FloatingHeadline' }: FloatingHeadlineProps) {
  return <Typography>{text}</Typography>;
}

import { Typography } from '@mui/material';

export interface StackedPrefaceProps {
  text?: string;
}

export function StackedPreface({ text = 'StackedPreface' }: StackedPrefaceProps) {
  return <Typography>{text}</Typography>;
}

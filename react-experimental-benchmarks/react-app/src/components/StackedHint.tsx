import { Typography } from '@mui/material';

export interface StackedHintProps {
  text?: string;
}

export function StackedHint({ text = 'StackedHint' }: StackedHintProps) {
  return <Typography>{text}</Typography>;
}

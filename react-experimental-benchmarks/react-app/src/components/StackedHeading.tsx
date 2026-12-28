import { Typography } from '@mui/material';

export interface StackedHeadingProps {
  text?: string;
}

export function StackedHeading({ text = 'StackedHeading' }: StackedHeadingProps) {
  return <Typography>{text}</Typography>;
}

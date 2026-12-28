import { Typography } from '@mui/material';

export interface InlineHeadingProps {
  text?: string;
}

export function InlineHeading({ text = 'InlineHeading' }: InlineHeadingProps) {
  return <Typography>{text}</Typography>;
}

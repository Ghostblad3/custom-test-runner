import { Typography } from '@mui/material';

export interface SubtleHeadingProps {
  text?: string;
}

export function SubtleHeading({ text = 'SubtleHeading' }: SubtleHeadingProps) {
  return <Typography>{text}</Typography>;
}

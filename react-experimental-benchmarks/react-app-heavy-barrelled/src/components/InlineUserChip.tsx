import { Chip } from '@mui/material';
import { Heavy0272 } from '../barrel-components';

export interface InlineUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineUserChip({ label = 'InlineUserChip', onDelete }: InlineUserChipProps) {
  return (
    <>
      <Heavy0272 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}

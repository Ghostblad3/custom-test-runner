import { Chip } from '@mui/material';
import { Heavy0139 } from '../barrel-components';

export interface InlineStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineStatusChip({ label = 'InlineStatusChip', onDelete }: InlineStatusChipProps) {
  return (
    <>
      <Heavy0139 />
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

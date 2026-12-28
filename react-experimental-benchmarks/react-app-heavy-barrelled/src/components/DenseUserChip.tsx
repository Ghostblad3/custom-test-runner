import { Chip } from '@mui/material';
import { Heavy0965 } from '../barrel-components';

export interface DenseUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseUserChip({ label = 'DenseUserChip', onDelete }: DenseUserChipProps) {
  return (
    <>
      <Heavy0965 />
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

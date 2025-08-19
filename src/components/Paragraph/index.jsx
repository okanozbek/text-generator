import { Field, Input } from '@chakra-ui/react';
import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { setParagraph, useParagraph } from '../../redux/textGeneratorSlices';

const Paragraph = () => {
  const dispatch = useDispatch();
  const paragraph = useParagraph();

  const handleParagraphChange = useCallback(
    (e) => {
      const raw = Number(e.target.value);
      const value = Number.isFinite(raw) ? Math.max(1, raw) : 1;
      dispatch(setParagraph(value));
    },
    [dispatch]
  );

  return (
    <div>
      <Field.Root>
        <Field.Label>Paragraphs:</Field.Label>
        <Input
          type="number"
          variant={'subtle'}
          size={'sm'}
          value={paragraph}
          onChange={handleParagraphChange}
        />
      </Field.Root>
    </div>
  );
};

export default Paragraph;

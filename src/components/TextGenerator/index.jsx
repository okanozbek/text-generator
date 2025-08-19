import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchText, useError, useFormatType, useLoading, useParagraph, useText } from '../../redux/textGeneratorSlices';
import {
  Box,
  Card,
  Container,
  Flex,
  SkeletonText,
  Text,
} from '@chakra-ui/react';
import FormatTypeSelectBox from '../FormatTypeSelectBox';
import Paragraph from '../Paragraph';

const TextGenerator = () => {
  const dispatch = useDispatch();

  const paragraph = useParagraph();
  const type = useFormatType();
  const loading = useLoading();
  const text = useText();
  const error = useError();

  useEffect(() => {
    dispatch(fetchText({ paragraph, type }));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Box width="100%" mt={10}>
      <Text textStyle="3xl"> Text Generator App</Text>
      <Container overflow="hidden" my={4} px={2}>
        <Flex gap="4" justify="center">
          <Paragraph />
          <FormatTypeSelectBox />
        </Flex>
        <Card.Root size="sm" mt={4} rounded={10} backgroundColor={error ? 'red.200' : 'primary'}>
          <Card.Body overflow={loading ? 'hidden' : 'auto'}>
            {!loading && !error ? (
              <Text textStyle="sm">
                {text}
              </Text>
            ) : (
              <SkeletonText
                noOfLines={paragraph * 2}
                width="10000px"
                overflow="hidden"
                loading={loading}
              />
            )}
            {error && (
              <Text color="red.600" mt={2}>
                Error: {error}
              </Text>
            )}
          </Card.Body>
        </Card.Root>
      </Container>
    </Box>
  );
};

export default TextGenerator;

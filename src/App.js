import { Flex, Icon, Link, Text } from '@chakra-ui/react';
import './App.css';
import TextGenerator from './components/TextGenerator';
import { FaGithubAlt, FaLinkedin } from 'react-icons/fa6';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <TextGenerator />
      </header>
      <footer className="App-footer">
        <Flex justifyContent="center" alignItems="center" mt={4} gap={2}>
          <Link href="https://github.com/okanozbek" aria-label="GitHub">
            <Icon as={FaGithubAlt} size="lg" />
          </Link>
          <Link href="https://linkedin.com/in/okan-ozbek" aria-label="LinkedIn">
            <Icon as={FaLinkedin} size="lg" />
          </Link>
        </Flex>
        <Text fontSize="sm" color="gray.500" mt={2} mb={4}>
          © {new Date().getFullYear()} Okan Ozbek. All rights reserved.
        </Text>
      </footer>
    </div>
  );
}

export default App;

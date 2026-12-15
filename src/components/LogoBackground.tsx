import { Image } from '@chakra-ui/react';
import logo from '../assets/logo-oliveira-filho.png';

const LogoBackground = () => (
  <Image
    src={logo}
    alt=""
    aria-hidden="true"
    display={{ base: 'none', md: 'block' }}
    position="absolute"
    right="20px"
    top="50%"
    transform="translateY(-50%)"
    h={{ md: '160px', lg: '220px' }}
    w="auto"
    filter="brightness(0) invert(1)"
    opacity={0.08}
    zIndex={0}
    pointerEvents="none"
  />
);

export default LogoBackground;

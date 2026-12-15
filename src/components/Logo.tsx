import { Image } from '@chakra-ui/react';
import logo from '../assets/logo-oliveira-filho.png';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

const heights = {
  sm: '40px',
  md: { base: '60px', md: '80px' },
  lg: '80px',
};

const Logo = ({ size = 'md' }: LogoProps) => (
  <Image
    src={logo}
    alt="Oliveira Filho - Projetos e Instalações"
    h={heights[size]}
    w="auto"
    objectFit="contain"
    draggable={false}
  />
);

export default Logo;

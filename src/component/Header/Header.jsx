import React, { useState, useEffect } from 'react';
import { Flex, Heading, Wrap, WrapItem, VStack, IconButton, useDisclosure, Link, Button, Box, HStack } from '@chakra-ui/react';
import Navigation from '../Menu/Navigation';
import { NavLink, useLocation  } from 'react-router-dom';
import { FiMenu, FiX  } from "react-icons/fi";
import { defaultHeaderProps } from './Header.type';
import "./header.css";
import Heading2 from '../Heading/Heading';

function Header(props) {
  const { isOpen, onClose, onToggle } = useDisclosure();
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setIsSticky(currentScroll > 50);
    };

    window.addEventListener('scroll', handleScroll);
    // Cleanup function
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Check if on corporate-wellness route
  const location = useLocation();
  const isCorporateSubdomain = window.location.hostname === 'corporate.perpetua.ie';
  const isCorporateWellness = isCorporateSubdomain || location.pathname === '/corporate-wellness' || location.pathname === "/corporate-fitness-classes" || location.pathname === "/corporate-gym-memberships" || location.pathname === "/corporate-wellness-app" || location.pathname === "/corporate-wellness-events" || location.pathname === "/corporate-gym-management";

  // 

  const isByLandingPage =  location.pathname === '/hyrox-landing-page' || location.pathname === '/hyrox-simulation-page' || location.pathname === '/nutrition-landing-page' || location.pathname === '/just-gym-page';

  const isByLandingPageHeader = location.pathname === '/crossfit-dublin/academy' || location.pathname === '/personal-training-consult' || location.pathname === '/intro-offer-page';

  return (
    !isByLandingPage && <Flex alignContent="space-between" width={"full"} alignItems={"center"} justifyContent={"center"} paddingStart={{ sm: '0', md: "0" }} paddingEnd={{ sm: '0', md: "0" }} className={`navbar ${isSticky ? 'is_sticky' : ''} ${isOpen ? "modal_open_menu" : ""}`} backgroundColor={isOpen && "#000"} borderBottom={isOpen && "1px solid #78787833"}>
      {props.isLogo || props.isNavigation || props.isButton ? (<>
        {
        <Flex height={{ base: '70px', md: '70px', lg: "90px" }} alignItems={"center"} className='togelbuttn_inner' >
          <IconButton icon={isOpen ? <FiX /> : <FiMenu display={"inline-block"} />} className="_togelbuttn" fontSize='30px' height="35px" textAlign="center" padding={"0"} margin="0 !important" onClick={onToggle} color={isSticky ? "#fff" : isOpen ? "#fff" : "#fff"} />
        </Flex>
        }
        <Wrap width="100%" className='headerWrap -hader'>

          {props.isLogo &&
            <WrapItem textAlign={{ lg: "center", xl: "left" }} height={{ base: '70px', md: '70px', lg: "90px" }} alignItems={"center"} justifyContent={"left"} className='logo-section'>
              <Heading className='_logo' as={"p"} color={isSticky ? "#fff" : "#fff"} margin={{ sm: "0 auto", lg: "0" }} fontSize={{ sm: 'xs', md: 'md', lg: "lg", xl: "lg" }}><Link href='/' _hover="textDecoration:none" color={isOpen && '#fff'} >PERPETUA</Link></Heading>
            </WrapItem>
          }

          {props.isNavigation &&
            <VStack align={{ md: "left" }} height='100%' width={{ sm: "0", lg: '0' }} paddingLeft={{ lg: "0" }} >
              <Navigation isCorporateWellness={isCorporateWellness} isDrawerOpen={isOpen} closeDrawer={onClose} isSticky={isSticky} />
            </VStack>
          }
        </Wrap>
        {!isCorporateWellness && !isByLandingPageHeader && <VStack flexDirection='row' height={{ base: '70px', md: '70px', lg: "90px" }} alignItems={"center"} className='header_button_wrap'>
          <Flex paddingRight='7px' display={{ sm: "none", lg: "flex" }}>
            <Link href='/pricing'>
              <Button
                borderColor='Red' color={isSticky ? "#fff" : isOpen ? "#fff" : "#fff"} borderRadius='25px'
                borderWidth='2px' _hover={{ bg: 'Red' }} textTransform='uppercase' width={{ sm: "82px", md: '110px' }}
                fontSize={{ sm: "10px", md: "12px" }} variant='outline' marginRight={{ sm: '7px', md: "10px" }}
              >Buy Credits</Button>
            </Link>
            <Link href='/timetable'>
              <Button
                borderColor='Red' color={isSticky ? "#fff" : isOpen ? "#fff" : "#fff"} borderRadius='25px'
                borderWidth='2px' _hover={{ bg: 'Red' }} textTransform='uppercase'
                fontSize={{ sm: "10px", md: "12px" }} variant='outline' width={{ sm: "82px", md: '110px' }}
              >Book Class</Button>
            </Link>
          </Flex>
        </VStack>}
        {isByLandingPageHeader &&
         <Box position='absolute' top='5px' right='50px' display={{sm:"none", lg:"block"}}>
             <Box display='flex' flexDirection='column' alignItems={{sm:"center", md:'flex-end' }}justifyContent='end'>
            <Box>
                <HStack>
                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                    <i class="bi bi-star-fill" style={{ color: '#d12c41', fontSize: "20px" }}></i>
                </HStack>
                <Heading2 title={<>22000+ reviews</>} variant='smallheading' color='#fff' textAlign={{md:"right"}} />
            </Box>
            { location.pathname === '/crossfit-dublin/academy' && <Heading2 title={<>Perpetua Fitness <span style={{color: '#d12c41'}}>Crossfit Dublin</span></>} variant='extrasmall' color='#fff' />}
            { location.pathname === '/personal-training-consult' &&
              <Heading2 title={<>DUBLIN'S PREMIER  <span style={{color: '#d12c41'}}>PERSONAL TRAINING</span></>} variant='extrasmall' color='#fff' />
            }
            { location.pathname === '/intro-offer-page' &&
              <Heading2 title={<>Dublin’s Premium  <span style={{color: '#d12c41'}}>Fitness Community</span></>} variant='extrasmall' color='#fff' />
            }
          </Box>
         </Box>
        }
      </>) : null}
    </Flex>
  );
}

export default Header;
Header.defaultProps = defaultHeaderProps;
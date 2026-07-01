import React, { useState, useEffect } from 'react';
import { Box, Text, Link, useDisclosure, Modal, ModalBody, ModalCloseButton, ModalContent, ModalOverlay  } from '@chakra-ui/react';
import { NavLink, useLocation } from 'react-router-dom';
import Heading from '../Heading/Heading';
import Button from '../Button/CustomeButton';
import SalesTeamForm from '../Form/SalesTeamForm';

const LocatonIntroOffer = () => {
  const location = useLocation();

  // ✅ Show only on specific pages
  const isLocationIntroOffer = location.pathname === '/intro-offer';
  const isCorporateSubdomain = window.location.hostname === 'corporate.perpetua.ie';
  const isCorporateWellness = isCorporateSubdomain || location.pathname === '/corporate-wellness' || location.pathname === "/corporate-fitness-classes" || location.pathname === "/corporate-gym-memberships" || location.pathname === "/corporate-wellness-app" || location.pathname === "/corporate-wellness-events" || location.pathname === "/corporate-gym-management";

  const isSpeakPopUp = location.pathname === '/crossfit-dublin' || location.pathname === '/small-group-personal-training-dublin' || location.pathname === '/personal-training-dublin' || location.pathname === '/nutrition-coaching-dublin' || location.pathname === '/pregnancy-exercise-dublin' || location.pathname === '/luxury-gym-dublin-city-centre';
  const { isOpen: isSalesOpen, onOpen: onSalesOpen, onClose: onSalesClose } = useDisclosure();

  const isByLandingPage = location.pathname === '/crossfit-dublin/academy' || location.pathname === '/personal-training-consult' || location.pathname === '/hyrox-landing-page' || location.pathname === '/hyrox-simulation-page' || location.pathname === '/intro-offer-page' || location.pathname === '/nutrition-landing-page' || location.pathname === '/just-gym-page';
  
  // ✅ Sticky state
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const isDesktop = window.innerWidth > 767;

      // ✅ Show after scroll
      if (scrollY > 400 && isDesktop) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // run once on load
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      { !isCorporateWellness && showSticky && !isByLandingPage && !isSpeakPopUp && (
        <Box
          position="fixed"
          bottom="30px"
          left="30px"
          zIndex="999"
          background="Red"
          display="flex"
          alignItems="center"
          padding="15px 20px"
          borderRadius="10px"
          gap="20px"
          maxWidth="max-content"
          className="isLocationIntro_wrap_destop is_sticky"
          transition="all 0.3s ease"
        >
          <Box>
            <Text
              fontSize="14px"
              fontFamily="poppins"
              textTransform="uppercase"
              color="#fff"
            >
              INTRO OFFER - NEW MEMBERS ONLY
            </Text>

            <Heading title="3 for €33" variant="small" color="#fff" />
          </Box>

          <Box>
            {!isLocationIntroOffer && <NavLink to="/intro-offer">
              <Button
                title="Claim offer"
                color="#000"
                className="location_banner_intro_btn"
                minW={{ sm: '100px', lg: '150px' }}
              />
            </NavLink>}
            {isLocationIntroOffer && <Link href="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=104433" isExternal={true}>
              <Button
                title="Claim offer"
                color="#000"
                className="location_banner_intro_btn"
                minW={{ sm: '100px', lg: '150px' }}
              />
            </Link>}
          </Box>
        </Box>
      )}

      {isSpeakPopUp && showSticky && 
        <>
          <Box
            position="fixed"
            bottom="30px"
            left="30px"
            zIndex="999"
            background="Red"
            display="flex"
            alignItems="center"
            padding="15px 20px"
            borderRadius="10px"
            gap="20px"
            maxWidth="max-content"
            className="isLocationIntro_wrap_destop is_sticky"
            transition="all 0.3s ease"
          >
            <Box>
              <Heading title="Speak to the Perpetua Team" variant="extrasmall" color="#fff" />
            </Box>

            <Box>
              <Button
                title="Get In Touch Today"
                color="#000"
                className="location_banner_intro_btn"
                minW={{ sm: '100px', lg: '150px' }}
                onClick={onSalesOpen}
              />
            </Box>
          </Box>
          <Modal isOpen={isSalesOpen} onClose={onSalesClose} size={{ sm: 'sm', md: 'xl' }}>
            <ModalOverlay />
            <ModalContent marginTop='100px' bg='#fff !important' padding='25px'>
              <Heading title='Speak To Our Sales Team' variant='small' />
              <ModalCloseButton color='#000 !important' />
              <ModalBody pb={6} className='ourSealPopup'>
                <SalesTeamForm onSalesClose={onSalesClose} />
              </ModalBody>
            </ModalContent>
          </Modal>
        </>
      }
    </>
  );
};

export default LocatonIntroOffer;

// import React, { useState, useEffect } from 'react';
// import { Flex, Wrap, WrapItem, Container, SimpleGrid, Box, Text } from '@chakra-ui/react';
// import { NavLink, useLocation } from 'react-router-dom';
// import Heading from '../Heading/Heading';
// import Button from '../Button/CustomeButton';

// const LocatonIntroOffer = () => {

//     const location = useLocation();
//     const isLocationIntroOffer = location.pathname === '/windmill-lane' || location.pathname === "/lennox-street";
//     const [showSticky, setShowSticky] = useState(false);
//     useEffect(() => {
//         const handleScroll = () => {
//             const scrollY = window.scrollY;
//             const isDesktop = window.innerWidth > 767;

//             if (scrollY > 550 && isDesktop) {
//                 setShowSticky(true);
//             } else {
//                 setShowSticky(false);
//             }
//         };

//         window.addEventListener("scroll", handleScroll);

//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);
//     //end 

//     return (
//         <>
//             {isLocationIntroOffer &&
//                 <Box background='Red' display='flex' alignItems='center' padding='15px 20px' borderRadius='10px' gap='20px' maxWidth='max-content' className='isLocationIntro_wrap_destop is_sticky'>
//                     <Box>
//                         <Text fontSize='14px' fontFamily='poppins' textTransform='uppercase' color="#fff">INTRO OFFER - NEW MEMBERS ONLY</Text>
//                         <Heading title="3 for €33" variant='small' color='#fff' />
//                     </Box>
//                     <Box>
//                         <NavLink to='/intro-offer'>
//                             <Button title='Claim offer' color="#000" className='location_banner_intro_btn' minW={{ sm: "100px", lg: "150px" }} />
//                         </NavLink>
//                     </Box>
//                 </Box>
//             }
//         </>
//     )
// }

// export default LocatonIntroOffer;

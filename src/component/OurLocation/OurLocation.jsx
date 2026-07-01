import React from 'react';
import Heading from '../Heading/Heading';
import { Box, Stack, Image, HStack, Link, useDisclosure, Modal, ModalOverlay, ModalContent, ModalCloseButton, ModalBody } from '@chakra-ui/react'
import Text from '../SubHeading/SubHeading';
import ButtonComponent from '../Button/CustomeButton';
import SalesTeamForm from '../Form/SalesTeamForm';

function OurLocation() {

    const { isOpen: isSalesOpen, onOpen: onSalesOpen, onClose: onSalesClose } = useDisclosure();

    return (
        <>
            <Stack borderBottom='3px solid #D9D9D9' paddingLeft='8px' position='relative' _after={{ position: 'absolute', content: '""', width: '40%', height: '3px', top: 'auto', bottom: '-3px', left: '0', background: 'Red', zIndex: '1' }}>
                <Heading title='Our Locations' variant='medium' margin='0px 0px 15px' lineHeight='1' />
            </Stack>
            <Stack paddingLeft='8px' marginTop='30px'>
                <HStack spacing='5px' alignItems='top'>
                    <Heading as='h4' variant='smallmid' title="PERPETUA FITNESS WINDMILL LANE" />
                </HStack>
                <HStack spacing='5px' alignItems='top'>
                    <Box as='span' paddingTop='5px'>
                        <Image src='../images/location.svg'></Image>
                    </Box>

                    <Text as='span'
                        title={<Box lineHeight='1.5'>CrossFit Dublin,<br />
                            2 Windmill Lane,<br />
                            Windmill Quarter,<br />
                            Dublin 2.<br />
                            D02 kX66</Box>}
                        width={{ base: '100%' }}
                        fontFamily="'BlenderProBold', sans-serif"
                        textTransform='uppercase'
                        fontSize='sm2'
                        lineHeight='1.2'
                    />
                </HStack>
                <HStack spacing='10px' alignItems='center' paddingTop='10px'>
                    <Box as='span' paddingTop='5px'>
                        <Image src={process.env.REACT_APP_CDN_URL+'images/phone.svg'} />
                    </Box>
                    <Link href="tel:01 524 26 35">
                        <Text as='span'
                            title='01 524 26 35'
                            width={{ base: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='inherit'
                            fontSize='xs2'
                            lineHeight='1.2'
                        />
                    </Link>
                </HStack>
                <HStack spacing='10px' alignItems='center' paddingTop='10px'>
                    <Box as='span' paddingTop='5px'>
                        <Image src={process.env.REACT_APP_CDN_URL+'images/email.svg'} />
                    </Box>
                    <Link href="mailto:windmilllane@perpetua.ie">
                        <Text as='span'
                            title='windmilllane@perpetua.ie'
                            width={{ base: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='inherit'
                            fontSize='xs2'
                            lineHeight='1.2'
                        /></Link>
                </HStack>
            </Stack>
            <Stack paddingLeft='8px' marginTop='30px' borderTop='1px solid #D9D9D9' paddingTop='30px'>
                <HStack spacing='5px' alignItems='top'>
                    <Heading as='h4' variant='smallmid' title="PERPETUA FITNESS LENNOX STREET" />
                </HStack>
                <HStack spacing='5px' alignItems='top'>
                    <Box as='span' paddingTop='5px'>
                        <Image src={process.env.REACT_APP_CDN_URL+'images/location.svg'} />
                    </Box>

                    <Text as='span'
                        title={<Box lineHeight='1.5'>The Lennox Building,<br />
                            Lennox St,<br />
                            Saint Kevin's,<br />
                            Dublin 2<br />
                            D02 FK02<br /></Box>}
                        width={{ base: '100%' }}
                        fontFamily="'BlenderProBold', sans-serif"
                        textTransform='uppercase'
                        fontSize='sm2'
                        lineHeight='1.2'
                    />
                </HStack>
                <HStack spacing='10px' alignItems='center' paddingTop='10px'>
                    <Box as='span' paddingTop='5px'>
                        <Image src={process.env.REACT_APP_CDN_URL+'images/phone.svg'} />
                    </Box>
                    <Link href="tel:01 524 26 35">
                        <Text as='span'
                            title='01 524 26 35'
                            width={{ base: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='inherit'
                            fontSize='xs2'
                            lineHeight='1.2'
                        /></Link>
                </HStack>
                <HStack spacing='10px' alignItems='center' paddingTop='10px'>
                    <Box as='span' paddingTop='5px'>
                        <Image src={process.env.REACT_APP_CDN_URL+'images/email.svg'} />
                    </Box>
                    <Link href="mailto:lennox@perpetua.ie">
                        <Text as='span'
                            title='lennox@perpetua.ie'
                            width={{ base: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='inherit'
                            fontSize='xs2'
                            lineHeight='1.2'
                        /></Link>
                </HStack>
            </Stack>
            <Stack paddingLeft='8px' marginTop='39px' paddingTop='39px' borderTop='1px solid #D9D9D9'>
                <Heading title='Other ways to get in touch' variant='smallmid' margin='0px 0px 5px' lineHeight='1' color='black' />
                <HStack spacing='10px' alignItems='top'>
                    <Box as='span' paddingTop='0px'>
                        <Image src={process.env.REACT_APP_CDN_URL+'images/email.svg'} width='30px' />
                    </Box>
                    <Link href="mailto:hello@perpetua.ie">
                        <Text as='span'
                            title='hello@perpetua.ie'
                            width={{ base: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='inherit'
                            fontSize='sm2'
                            lineHeight='1.2'
                        /></Link>
                </HStack>
            </Stack>
            <Stack paddingLeft='8px' marginTop='39px' paddingTop='39px' borderTop='1px solid #D9D9D9'>
                <Heading title='WINDMILL LANE OPENING HOURS:' variant='smallmid' margin='0px 0px 5px' lineHeight='1' color='black' />
                <HStack spacing='10px' alignItems='top'>
                    <Box as='span' paddingTop='5px'>
                        <Image src={process.env.REACT_APP_CDN_URL+'images/clock-outline.svg'} color='#000' />
                    </Box>
                    <Box display='flex' flexDirection='column' gap='8px'>
                        <Text as='span'
                            title='Monday - Thursday: 5:30am - 9:00pm'
                            width={{ sm: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='uppercase'
                            fontSize='sm2'
                            lineHeight='1.2'
                        />
                        <Text as='span'
                            title='Friday: 5:30am - 8:00pm'
                            width={{ sm: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='uppercase'
                            fontSize='sm2'
                            lineHeight='1.2'
                        />
                        <Text as='span'
                            title='Saturday & Sunday: 8:00am - 2:00pm'
                            width={{ sm: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='uppercase'
                            fontSize='sm2'
                            lineHeight='1.2'
                        />
                    </Box>
                </HStack>
            </Stack>
            <Stack paddingLeft='8px' marginTop='39px' paddingTop='39px' borderTop='1px solid #D9D9D9'>
                <Heading title='LENNOX STREET OPENING HOURS:' variant='smallmid' margin='0px 0px 5px' lineHeight='1' color='black' />
                <HStack spacing='10px' alignItems='top'>
                    <Box as='span' paddingTop='5px'>
                        <Image src={process.env.REACT_APP_CDN_URL+'images/clock-outline.svg'} width='30px' />
                    </Box>
                    <Box display='flex' flexDirection='column' gap='8px'>
                        <Text as='span'
                            title='Monday - Thursday: 6:00am - 2:30pm 4:00pm - 8.30pm'
                            width={{ sm: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='uppercase'
                            fontSize='sm2'
                            lineHeight='1.2'
                        />
                        <Text as='span'
                            title='Tuesday - Thursday: 6:00am - 8.30pm'
                            width={{ sm: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='uppercase'
                            fontSize='sm2'
                            lineHeight='1.2'
                        />
                        <Text as='span'
                            title='Friday: 6:00am - 8.00pm'
                            width={{ sm: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='uppercase'
                            fontSize='sm2'
                            lineHeight='1.2'
                        />
                        <Text as='span'
                            title='Saturday: 7:30am - 1:00pm'
                            width={{ sm: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='uppercase'
                            fontSize='sm2'
                            lineHeight='1.2'
                        />
                        <Text as='span'
                            title='Sunday: 8:00am - 1:00pm'
                            width={{ sm: '100%' }}
                            fontFamily="'BlenderProBold', sans-serif"
                            textTransform='uppercase'
                            fontSize='sm2'
                            lineHeight='1.2'
                        />
                        <Link onClick={onSalesOpen}>
                            <ButtonComponent className='sealTeamBtn' margin='20px 0 0' color='#000' title="Speak To Our Sales Team" />
                        </Link>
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
                    </Box>
                </HStack>
            </Stack>
        </>
    );
}

export default OurLocation;
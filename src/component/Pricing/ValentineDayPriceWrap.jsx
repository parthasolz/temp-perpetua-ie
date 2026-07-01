import React from 'react';
import { Box, Button, Center, Link, Flex, Image } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';

const ValentineDayPriceWrap = (props) => {
    return (
        <Box className="price_card4 ValentineDayPriceWrap_bg" pos='relative' border='1px solid #DFDFDF' padding='40px 20px 40px' borderRadius='7px' transition='all 0.3s ease' role="group" _hover={{ color: '#fff' }}>
            <Box
                overflow="hidden"
                position="absolute"
                inset="0"
                zIndex="-1"
                _groupHover={{ display:"none" }}
            >
                <Image
                    src="../images/heart.webp"
                    transition="transform 0.8s ease"
                    _groupHover={{ transform: "scale(1.1)" }}
                />
                <Box  position="absolute" left='0' right='0' backgroundColor='rgba(255,255,255,0.8)' height='100%' display='flex'zIndex="1" bottom='0' />
            </Box>
            <Box
                overflow="hidden"
                position="absolute"
                inset="0"
                zIndex="-1"
                className='ValentineDayPriceWrap_bg_show'
            >
                <Image
                    src="../images/heart.webp"
                    transition="transform 0.8s ease"
                    _groupHover={{ transform: "scale(1.1)" }}
                />
                <Box  position="absolute" left='0' right='0' backgroundColor='rgba(255,255,255,0.8)' height='100%' display='flex'zIndex="1" bottom='0' />
            </Box>
            {props.planname &&
                <Heading title={props.planname} variant='smallmid' textAlign='center' padding='20px 0 10px' color={props?.plannameColor ? props?.plannameColor : "inherit"} className=''  />
            }
            {props.currency &&
                <Heading title={props.currency} variant='extralarge' lineHeight='0.9' textAlign='center' color="#000" />
            }

            <Link href={props.link} _hover="textDecoration:none" isExternal={props.targetBlank} >
                <Center paddingTop='15px'>
                    <Button color='#fff' backgroundColor='#000' fontSize={{ sm: '12px', md: '16px', xl: '18px' }} textTransform='uppercase' lineHeight='1' width={{ sm: '100px', md: '150px', xl: '208px' }} minH='49px' _hover={{ bg: 'Red' }} transition='all 0.3s ease' _groupHover={{ backgroundColor: 'Red', color: '#fff' }} isDisabled={props?.isCheck ? !props?.isChecked : false}>
                        {props.buttonTitle}
                    </Button>
                </Center>
            </Link>
        </Box>
    )
}

export default ValentineDayPriceWrap;

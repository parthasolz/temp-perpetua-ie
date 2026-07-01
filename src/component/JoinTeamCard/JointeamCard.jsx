import React from 'react';
import { Box, Stack } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import Button from '../Button/CustomeButton';
function JointeamCard(props) {
    return (
        <>

            <Stack direction={{ base: 'column' }} spacing='0px' textAlign={{ base: 'left' }} alignItems={{ base: 'left' }} w={{ base: 'auto' }}>
                <Box width='100%' height='400px' bac backgroundImage={props.Imguri} backgroundPosition='top' position='relative' backgroundSize='cover' backgroundRepeat='no-repeat'>
                    <Box width={{ base: '100%' }} position='absolute' bottom='0' left='0' backgroundColor='rgba(0,0,0,0.5)' padding='20px 20px'>
                        <Heading variant='small' title={props.heading} as='h3' color='#fff'  />
                        {props.istext && <Text title={props.subtitle} as='small' color="#fff" fontSize={props.subheadingfontSize} margin='0 0 10px' display='flex' />}
                        <Box>
                            <Link to={props.to} >
                                <Button title={props.linktitle} color='#fff' minW='100px' className='wpf_btn' />
                            </Link>
                        </Box>
                    </Box>
                </Box>
            </Stack>
        </>
    )
}
export default JointeamCard;
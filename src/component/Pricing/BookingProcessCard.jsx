import React from 'react';
import { Box, Flex, Image } from '@chakra-ui/react';
import Text from '../SubHeading/SubHeading';
import Heading from '../Heading/Heading';

const BookingProcessCard = (props) => {
//    console.log(props.items)
    return (
        <Flex alignItems='center' gap='10px'>
            <Box pos='relative' width='237px' minH='160px' border='1px solid #787878' padding='15px 0' borderRadius='20px'>
                <Image src={props.items.icon} alt='' margin='0 auto' />
                <Box borderTop='1px solid #787878' paddingTop='15px' marginTop='15px' />
                <Text title={props.items.title} textAlign='center' color='#fff' textTransform='uppercase' padding='0 10px' />
                <Box className='booking_process_numbber'>
                    <Heading title={props.items.number} variant='small' color='#fff' />
                </Box>
            </Box>
            {props.items.number != 5  && (
                <i className="bi bi-arrow-right" style={{ color: '#fff', paddingTop:'5px' }}></i>
            )}
        </Flex>
    )
}

export default BookingProcessCard;

import { Flex,Box } from '@chakra-ui/react';
import React from 'react';
import LinkButton from '../Button/LinkButton';
import Heading from '../Heading/Heading';
import{Link} from 'react-router-dom';

function BlogCard(props) {
  return (
    <Flex flexDirection='column' border='1px solid' borderColor='LightGrey'>
        <Box
        backgroundImage={props.uri}
        backgroundPosition="center"
        backgroundRepeat="no-repeat"
        height={props.height}
        backgroundSize={"cover"}
        width='100%'
        ></Box>
        <Box>
            <Flex flexDirection='column' gridGap='10px' p='20px 10px'>
                <Heading title={props.date} lineHeight='1' variant='smallheading'></Heading>
                <Heading title={props.title} lineHeight='1' variant='extrasmall'></Heading>

                <Box textAlign='right' marginTop='10px'>
                    <Link to={props.link}>
                        <LinkButton title='Read More'  Imguri='/images/small-arrow.svg' padding="0px" />
                    </Link>
                </Box>
            </Flex>
        </Box>
    </Flex>
  );
}

export default BlogCard;
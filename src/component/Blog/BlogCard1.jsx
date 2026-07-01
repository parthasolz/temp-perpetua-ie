import React from 'react';
import { Flex, Box, Image } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import { NavLink } from 'react-router-dom';

const BlogCard1 = (props) => {
    return (
        <Box>
            <Box position='relative' className='blog_img_'>
                <Image src={props.image} alt='new_listing_img' width={{sm: '100%', md: '400px'}} height={{sm: '200px', md: '200px'}} objectFit='cover' />
                <Box position='absolute' left='0' right='0' top='0' bottom='0' display='flex' alignItems='center' justifyContent='center' flexDirection='column'>
                    <NavLink className='read_more' to={props.link || '#'} style={{ color: '#fff', fontFamily: 'poppins', fontSize: '14px', backgroundColor:'#D12C41', width:'130px', height:"40px", borderRadius:'23px', alignItems:'center', justifyContent:"center"  }} >
                        Read More
                    </NavLink>
                </Box>
            </Box>
            <Flex alignItems='center' justifyContent='space-between' paddingTop='20px'>
                <Flex color={props.white_color ? props.white_color :'#fff'} fontSize='14px' fontFamily='poppins' gap='8px'>
                    <i class="bi bi-clock" ></i>
                    {props.date || 'March 10, 2023'}
                </Flex>
                <Text title={props.tag || 'Undefined'} fontSize='14px' color={props.white_color ? props.white_color :'#fff'} textTransform='uppercase' />
            </Flex>
            <NavLink to={props.link || '#'} >
                <Heading title={props.heading} variant='extrasmall' className='read_title' color={props.white_color}textAlign='left' lineHeight='1' padding='10px 0' />
            </NavLink>
        </Box>
    )
}

export default BlogCard1;

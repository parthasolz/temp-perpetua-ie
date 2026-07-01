import React, { useEffect, useState } from 'react';
import { Flex, Box, Container, InputGroup, SimpleGrid, Tooltip, Input, Image, Menu, MenuButton, MenuList, UnorderedList, ListItem } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';
import { SearchIcon } from "@chakra-ui/icons";
import axios from 'axios';
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";

function BlogSearchForm(props) {
    const navigate = useNavigate(); // Initialize the navigate function

    const [catList, setCatList] = useState([]);
    const [isTooltipOpen, setIsTooltipOpen] = useState(false);
    const [search, setSearch] = useState(''); 

    useEffect(() => {
        axios({
            method: 'get',
            url: process.env.REACT_APP_ADMIN_API_BASE_URL + '/blogs/categories',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json'
            },

        }).then(response => {
            const categories = response.data.categories || [];
            setCatList(categories);
        }).catch(error => {
            console.log(error);
        });
        setSearch(props.search_by || '');
    }, []);

    const handleClick = (category_id) => () => {
        if (category_id === 'all') {
            navigate('/blog/all');
            window.location.reload(false);
            return;
        }
        navigate('/blog/category/' + category_id);
        window.location.reload(false);
    }

    const handleKeyDown = (event) => {
        if (event.key === 'Enter' && search.trim() !== '') {
            navigate('/blog/search/by=' + search);
            window.location.reload(false);
        }
    }

    const handleSearch = () => {
        if (search.trim() !== '') {
            navigate('/blog/search/by=' + search);
            window.location.reload(false);
        }
    }

    return (
        <>
            <Heading title='PERPETUA BLOG' variant='extralarge' textAlign='center' color='#fff' />
            <Text title='Your Daily Dose of Fitness & Motivation.' color='#fff' textAlign='center' />
            <Flex paddingTop="50px" gap="20px" maxW="550px" width="100%" position='relative' className='blog_listing_drop' margin='0 auto'>
                <Box maxW="487px" width="100%">
                    <InputGroup>                        
                        <Input
                            placeholder="Search"
                            fontFamily="poppins"
                            border="0"
                            color="white"
                            fontSize="16px"
                            borderRadius="5px"
                            backgroundColor="#202020"
                            height="53px"
                            className="searchInput"
                            onKeyDown={handleKeyDown} 
                            value={search} 
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <SearchIcon
                            className="SearchIcon"
                            color="white"
                            position="absolute"
                            right="20px"
                            top="0"
                            bottom="0"
                            margin="auto"
                            cursor="pointer"
                            zIndex="55"
                            onClick={handleSearch}
                        />
                    </InputGroup>
                </Box>

                <Menu >
                    <MenuButton
                        as={Box}
                        backgroundColor="#202020"
                        width="53px"
                        height="53px"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        borderRadius="md"
                        cursor="pointer"
                        position="relative"
                        onMouseEnter={() => setIsTooltipOpen(true)}
                        onMouseLeave={() => setIsTooltipOpen(false)}
                    >
                        <Tooltip
                            label="Search by Category"
                            fontSize="12px"
                            fontFamily="poppins"
                            placement="top"
                            bg="#fff"
                            color="#000"
                            hasArrow
                            isOpen={isTooltipOpen}
                        >
                            <Box
                                pointerEvents="none"
                                color="#fff"
                                width="53px"
                                height="53px"
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                            >
                                <i className="bi bi-grid"></i>
                            </Box>
                        </Tooltip>
                    </MenuButton>

                    {/* Dropdown opens on click */}
                    <MenuList
                        bg="#202020"
                        border="none"
                        padding="30px 40px"
                        color="#fff"
                        fontFamily="poppins"
                        fontSize="14px"
                        boxShadow="0 4px 10px rgba(0,0,0,0.4)"
                        zIndex='2'
                        width="100% !important"
                    >
                        <Box position='absolute' right='16px' top='-11px' zIndex='-1'>
                            <Image src='/images/Polygon_new_listing.png' />
                        </Box>
                        <Box mb="10px" fontSize="16px">
                            <Heading title='SEARCH BY CATEGORY' variant='medium' color='#fff' />
                        </Box>
                        <UnorderedList margin="0" paddingLeft="18px" fontFamily='poppins' spacing="8px" fontWeight='300' fontSize={{ sm: "16px", md: "18px", lg: "20px" }}>
                            <ListItem onClick={handleClick('all')} className='blogCatItem'>All</ListItem>
                            {catList.map((item, index) => {
                                return (
                                    <ListItem key={index} onClick={handleClick(item.slug)} className='blogCatItem'>{item.title}</ListItem>
                                );
                            })}
                        </UnorderedList>
                    </MenuList>
                </Menu>
            </Flex>
        </>
    )
}

export default BlogSearchForm

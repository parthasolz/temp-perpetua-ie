import React, { useEffect, useState } from 'react';
import { Flex, Box, Container, InputGroup, SimpleGrid, Tooltip, Input, Image, Menu, MenuButton, MenuList, UnorderedList, Link, Center, Skeleton, SkeletonText } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import { SearchIcon } from "@chakra-ui/icons";
import BlogCard1 from '../component/Blog/BlogCard1';
import axios from 'axios';
import moment from 'moment';
import { useParams, useLocation, useNavigate } from "react-router-dom";
import BlogSearchForm from '../component/Blog/BlogSearchForm';
import MetaTitle from './MetaTitle';

const BlogByCategory = () => {

    const navigate = useNavigate(); // Initialize the navigate function

    const [isTooltipOpen, setIsTooltipOpen] = useState(false);
    const [categoryDetails, setCategoryDetails] = useState({});
    const [blogsByCategory, setBlogsByCategory] = useState([]);
    const [catList, setCatList] = useState([]);
    const [catMetaTitle, setCatMetaTitle] = useState('Blog | Perpetua Fitness');
    const [catMetaDesc, setCatMetaDesc] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMorePages, setHasMorePages] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [isInitialLoading, setIsInitialLoading] = useState(true);

    const { category_id } = useParams();

    useEffect(() => {
        if (!category_id) return;

        // Reset state when category changes
        setCurrentPage(1);
        setBlogsByCategory([]);
        setIsInitialLoading(true);

        // Step 1: Fetch category details
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_ADMIN_API_BASE_URL}/blogs/categories/single`,
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            params: {
                slug: category_id,
            },
        })
            .then((response) => {
                const categoryData = response.data?.data || {};
                console.log('Category details:', categoryData);

                setCategoryDetails(categoryData);
                setCatMetaTitle(categoryData.meta_title || 'Blog | Perpetua Fitness');
                setCatMetaDesc(categoryData.meta_description || '');

                // Step 2: Fetch blogs for this category (using numeric ID)
                if (categoryData.id) {                 
                    fetchBlogsForCategory(1);
                }
            })
            .catch((error) => {
                console.error('Error fetching category:', error);
            });
    }, [category_id]);

    useEffect(() => {
        const handleScroll = () => {
            // Check if user has scrolled near bottom of page
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight;
            const clientHeight = document.documentElement.clientHeight;
            
            // Adjust trigger distance based on screen size - 600px for mobile, 200px for desktop
            const isMobile = window.innerWidth < 768;
            const triggerDistance = isMobile ? 600 : 200;
            
            if (scrollTop + clientHeight >= scrollHeight - triggerDistance && hasMorePages && !isLoadingMore && !isInitialLoading) {
                fetchBlogsForCategory(currentPage + 1);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [currentPage, hasMorePages, isLoadingMore, isInitialLoading, category_id]);

    const fetchBlogsForCategory = (page) => {
        setIsLoadingMore(page > 1);
        if (page === 1) {
            setIsInitialLoading(true);
        }

        axios({
            method: 'get',
            url: `${process.env.REACT_APP_ADMIN_API_BASE_URL}/blogs/filter`,
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            params: {
                category_by_id: category_id,
                page: page,
            },
        })
            .then((res) => {
                if (res.data && res.data.status) {
                    console.log('Blogs:', res.data.data);
                    const newBlogs = res.data.data.data || [];
                    
                    // Append new blogs to existing ones if loading more
                    if (page > 1) {
                        setBlogsByCategory(prev => [...prev, ...newBlogs]);
                    } else {
                        setBlogsByCategory(newBlogs);
                    }

                    // Check if there are more pages
                    const pagination = res.data.data;
                    setHasMorePages(pagination.current_page < pagination.last_page);
                    setCurrentPage(pagination.current_page);
                }
            })
            .catch((err) => {
                console.error('Failed to fetch blogs for category', err);
            })
            .finally(() => {
                setIsLoadingMore(false);
                setIsInitialLoading(false);
            });
    };    

    return (
        <Box paddingTop={{ base: '70px', md: '91px' }} backgroundColor='#000' className='blog_listing_new'>
            <Box>
                <Container maxW='container.xl'>
                    <BlogSearchForm />
                </Container>
            </Box>
            {/* Meta tags for category page */}
            {(catMetaTitle || catMetaDesc) && (
                <MetaTitle title={catMetaTitle} content={catMetaDesc} metaTitle={catMetaTitle} />
            )}
            <Box paddingTop={{ base: '40px', md: '80px' }} paddingBottom={{ base: '40px', md: '60px' }}>
                <Container maxW='container.xl'>
                    <Box>
                        <Flex alignItems='center' justifyContent='space-between' flexDirection={{ base: 'column', md: 'row' }} gap={{ base: '20px', md: '0' }}>
                            <Box width='100%'>
                                <Heading title={categoryDetails.title || 'Category Title'} variant='medium' color='#fff' />
                                <Text title={categoryDetails.meta_description || ''} color='#fff' textTransform='uppercase' />
                            </Box>
                        </Flex>
                        <SimpleGrid columns={{ sm: '1', md: '2', xl: '3' }} spacing={{ base: 4, md: 6 }} paddingTop={{ base: '30px', md: '40px' }}>
                            {isInitialLoading ? (
                                // Show skeleton placeholders while loading
                                Array.from({ length: 6 }).map((_, i) => (
                                    <Box key={i} marginBottom={{ base: '20px', md: '40px' }}>
                                        <Skeleton height={{ base: '180px', md: '200px' }} borderRadius='md' />
                                        <Flex alignItems='center' justifyContent='space-between' paddingTop='20px'>
                                            <Skeleton height='20px' width='120px' />
                                            <Skeleton height='20px' width='80px' />
                                        </Flex>
                                        <SkeletonText mt='4' noOfLines={2} spacing='4' skeletonHeight='2' />
                                    </Box>
                                ))
                            ) : blogsByCategory && blogsByCategory.length > 0 ? (
                                blogsByCategory.map((b, i) => (
                                    <Box key={b.id || i} marginBottom={{ base: '20px', md: '40px' }}>
                                        <BlogCard1
                                            image={b && b.image_path && b.image_path !== 'null' ? b.image_path : `${process.env.REACT_APP_CDN_URL}images/no-image.webp`}
                                            heading={b.title || b.heading || ''}
                                            date={b.created_at ? moment(b.created_at).format('MMMM Do YYYY') : ''}
                                            link={b.slug ? '/blog/' + b.slug : '#'}
                                            tag={categoryDetails.title}
                                        />
                                    </Box>
                                ))
                            ) : (
                                <p style={{ color: '#fff' }}>No blogs found for this category.</p>
                            )}
                        </SimpleGrid>
                        {isLoadingMore && (
                            <SimpleGrid columns={{ sm: '1', md: '2', xl: '3' }} spacing={{ base: 4, md: 6 }} paddingTop={{ base: '20px', md: '40px' }}>
                                {Array.from({ length: 3 }).map((_, i) => (
                                    <Box key={`loading-${i}`} marginBottom={{ base: '20px', md: '40px' }}>
                                        <Skeleton height={{ base: '180px', md: '200px' }} borderRadius='md' />
                                        <Flex alignItems='center' justifyContent='space-between' paddingTop='20px'>
                                            <Skeleton height='20px' width='120px' />
                                            <Skeleton height='20px' width='80px' />
                                        </Flex>
                                        <SkeletonText mt='4' noOfLines={2} spacing='4' skeletonHeight='2' />
                                    </Box>
                                ))}
                            </SimpleGrid>
                        )}
                    </Box>
                </Container>
            </Box>
        </Box>
    )
}

export default BlogByCategory;

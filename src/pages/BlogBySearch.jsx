import React, { useEffect, useState } from 'react';
import { Flex, Box, Container, SimpleGrid, Image, Spinner, Center, Skeleton, SkeletonText } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import BlogCard1 from '../component/Blog/BlogCard1';
import axios from 'axios';
import moment from 'moment';
import { useParams } from "react-router-dom";
import BlogSearchForm from '../component/Blog/BlogSearchForm';

function BlogBySearch() {

    const [blogsBySearch, setBlogsBySearch] = useState([]);
    const [isInitialLoading, setIsInitialLoading] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMorePages, setHasMorePages] = useState(false);

    const { query } = useParams();

    useEffect(() => {
        if (!query) { 
            setBlogsBySearch([]); 
            setIsInitialLoading(false); 
            return; 
        }
        // Reset state when query changes
        setCurrentPage(1);
        setBlogsBySearch([]);
        fetchBlogsBySearch(1);
    }, [query]);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight;
            const clientHeight = document.documentElement.clientHeight;
            
            const isMobile = window.innerWidth < 768;
            const triggerDistance = isMobile ? 600 : 200;
            
            if (scrollTop + clientHeight >= scrollHeight - triggerDistance && hasMorePages && !isLoadingMore && !isInitialLoading) {
                fetchBlogsBySearch(currentPage + 1);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [currentPage, hasMorePages, isLoadingMore, isInitialLoading, query]);

    const fetchBlogsBySearch = (page) => {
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
                search_by: query,
                page: page,
            },
        })
            .then((res) => {
                if (res.data && res.data.status) {
                    const payload = res.data.data;
                    const list = Array.isArray(payload) ? payload : (payload && Array.isArray(payload.data) ? payload.data : []);
                    
                    if (page > 1) {
                        setBlogsBySearch(prev => [...prev, ...list]);
                    } else {
                        setBlogsBySearch(list);
                    }

                    // Check if there are more pages (if pagination info available)
                    if (payload && payload.current_page && payload.last_page) {
                        setHasMorePages(payload.current_page < payload.last_page);
                        setCurrentPage(payload.current_page);
                    } else {
                        setHasMorePages(false);
                    }
                } else {
                    setBlogsBySearch([]);
                    setHasMorePages(false);
                }
            })
            .catch((err) => {
                console.error('Failed to fetch blogs for search', err);
                setBlogsBySearch([]);
                setHasMorePages(false);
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
                    <BlogSearchForm search_by={query} />
                </Container>
            </Box>
            <Box paddingTop={{ base: '40px', md: '80px' }} paddingBottom={{ base: '40px', md: '60px' }}>
                <Container maxW='container.xl'>
                    <Box>
                        <Flex alignItems='center' justifyContent='space-between' flexDirection={{ base: 'column', md: 'row' }} gap={{ base: '20px', md: '0' }}>
                            <Box width='100%'>
                                <Text title={'Search Result'} color='#fff' textTransform='uppercase' />
                            </Box>
                        </Flex>
                        <SimpleGrid columns={{ sm: 1, md: 2, xl: 3 }} spacing={{ base: 4, md: 6 }} paddingTop={{ base: '30px', md: '40px' }}>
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
                            ) : blogsBySearch && blogsBySearch.length > 0 ? (
                                blogsBySearch.map((b, i) => (
                                    <Box key={b.id || i} marginBottom={{ base: '20px', md: '40px' }}>
                                        <BlogCard1
                                            image={b && b.image_path && b.image_path !== 'null' ? b.image_path : `${process.env.REACT_APP_CDN_URL}images/no-image.webp`}
                                            heading={b.title || b.heading || ''}
                                            date={b.created_at ? moment(b.created_at).format('MMMM Do YYYY') : ''}
                                            link={b.slug ? '/blog/' + b.slug : '#'}
                                            tag={b.category ? b.category.title : ''}
                                        />
                                    </Box>
                                ))
                            ) : (
                                <Text title={'No results found'} color='#ccc' textTransform='uppercase' />
                            )}
                        </SimpleGrid>
                        {isLoadingMore && (
                            <SimpleGrid columns={{ sm: 1, md: 2, xl: 3 }} spacing={{ base: 4, md: 6 }} paddingTop={{ base: '20px', md: '40px' }}>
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

export default BlogBySearch

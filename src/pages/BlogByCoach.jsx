import React, { useEffect, useState } from 'react';
import { Flex, Box, Container, SimpleGrid, Skeleton, SkeletonText } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import BlogCard1 from '../component/Blog/BlogCard1';
import axios from 'axios';
import moment from 'moment';
import { useParams, useNavigate } from "react-router-dom";
import BlogSearchForm from '../component/Blog/BlogSearchForm';
import MetaTitle from './MetaTitle';

const BlogByCoach = () => {

    const navigate = useNavigate();

    const [coachDetails, setCoachDetails] = useState({});
    const [blogsByCoach, setBlogsByCoach] = useState([]);
    const [coachMetaTitle, setCoachMetaTitle] = useState('Blog | Perpetua Fitness');
    const [coachMetaDesc, setCoachMetaDesc] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMorePages, setHasMorePages] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [isInitialLoading, setIsInitialLoading] = useState(true);

    const { coach_slug } = useParams();

    useEffect(() => {
        if (!coach_slug) return;

        // Reset state when coach changes
        setCurrentPage(1);
        setBlogsByCoach([]);
        setIsInitialLoading(true);

        // Fetch blogs for this coach
        fetchBlogsForCoach(1);
    }, [coach_slug]);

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
                fetchBlogsForCoach(currentPage + 1);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [currentPage, hasMorePages, isLoadingMore, isInitialLoading, coach_slug]);

    const fetchBlogsForCoach = (page) => {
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
                coach_slug: coach_slug,
                page: page,
            },
        })
            .then((res) => {
                if (res.data && res.data.status) {
                    console.log('Blogs:', res.data.data);
                    const newBlogs = res.data.data.data || [];
                    
                    // Append new blogs to existing ones if loading more
                    if (page > 1) {
                        setBlogsByCoach(prev => [...prev, ...newBlogs]);
                    } else {
                        setBlogsByCoach(newBlogs);
                    }

                    // Check if there are more pages
                    const pagination = res.data.data;
                    setHasMorePages(pagination.current_page < pagination.last_page);
                    setCurrentPage(pagination.current_page);

                    // Set meta information from first blog's coach if available
                    if (newBlogs.length > 0 && newBlogs[0].coach) {
                        const coach = newBlogs[0].coach;
                        setCoachDetails(coach);
                        setCoachMetaTitle(`Blogs by ${coach.name || coach_slug} | Perpetua Fitness`);
                        setCoachMetaDesc(`Read blogs written by ${coach.name || coach_slug}`);
                    }
                }
            })
            .catch((err) => {
                console.error('Failed to fetch blogs for coach', err);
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
            {/* Meta tags for coach page */}
            {(coachMetaTitle || coachMetaDesc) && (
                <MetaTitle title={coachMetaTitle} content={coachMetaDesc} metaTitle={coachMetaTitle} />
            )}
            <Box paddingTop={{ base: '40px', md: '80px' }} paddingBottom={{ base: '40px', md: '60px' }}>
                <Container maxW='container.xl'>
                    <Box>
                        <Flex alignItems='center' justifyContent='space-between' flexDirection={{ base: 'column', md: 'row' }} gap={{ base: '20px', md: '0' }}>
                            <Box width='100%'>
                                <Heading title={coachDetails.name || coach_slug || 'Coach'} variant='medium' color='#fff' />
                                <Text title={`Blogs by ${coachDetails.name || coach_slug}`} color='#fff' textTransform='uppercase' />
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
                            ) : blogsByCoach && blogsByCoach.length > 0 ? (
                                blogsByCoach.map((b, i) => (
                                    <Box key={b.id || i} marginBottom={{ base: '20px', md: '40px' }}>
                                        <BlogCard1
                                            image={b && b.image_path && b.image_path !== 'null' ? b.image_path : `${process.env.REACT_APP_CDN_URL}images/no-image.webp`}
                                            heading={b.title || b.heading || ''}
                                            date={b.created_at ? moment(b.created_at).format('MMMM Do YYYY') : ''}
                                            link={b.slug ? '/blog/' + b.slug : '#'}
                                            tag={coachDetails.name}
                                        />
                                    </Box>
                                ))
                            ) : (
                                <p style={{ color: '#fff' }}>No blogs found for this coach.</p>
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

export default BlogByCoach

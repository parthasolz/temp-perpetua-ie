import React, { useEffect, useState } from 'react';
import { Flex, Box, Container, SimpleGrid, Link, Image, Spinner, Center, Skeleton, SkeletonText } from '@chakra-ui/react';
import Heading from '../component/Heading/Heading';
import Text from '../component/SubHeading/SubHeading';
import { SearchIcon } from "@chakra-ui/icons";
import BlogCard1 from '../component/Blog/BlogCard1';
import BlogCarousel from '../component/Blog/BlogCarousel';
import axios from 'axios';
import moment from 'moment';
import BlogSearchForm from '../component/Blog/BlogSearchForm';
import MetaTitle from './MetaTitle';


const BlogListingNew = () => {

    const [catList, setCatList] = useState([]);
    const [blogsByCategory, setBlogsByCategory] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [visibleCount, setVisibleCount] = useState(5);
    const VISIBLE_STEP = 5;

    useEffect(() => {
        setIsLoading(true);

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

            if (!categories.length) {
                setIsLoading(false);
                return;
            }

            // batch fetch blogs for each category and set state once
            const requests = categories.map(cat =>
                axios({
                    method: 'get',
                    url: process.env.REACT_APP_ADMIN_API_BASE_URL + '/blogs/filter',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json'
                    },
                    params: { category_by_id: cat.slug }
                }).then(res => ({ slug: cat.slug, data: res.data && res.data.status ? res.data.data : [] }))
                .catch(err => {
                    console.log('Failed to fetch blogs for category', cat.slug, err);
                    return { slug: cat.slug, data: [] };
                })
            );

            Promise.all(requests).then(results => {
                const map = {};
                results.forEach(r => { map[r.slug] = r.data; });
                setBlogsByCategory(map);
                setIsLoading(false);
            }).catch(err => {
                console.log('Error fetching category blogs', err);
                setIsLoading(false);
            });

        }).catch(error => {
            console.log(error);
            setIsLoading(false);
        });

    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight;
            const clientHeight = document.documentElement.clientHeight;
            
            const isMobile = window.innerWidth < 768;
            const triggerDistance = isMobile ? 600 : 200;
            
            if (scrollTop + clientHeight >= scrollHeight - triggerDistance && visibleCount < catList.length && !isLoading) {
                setVisibleCount(prev => Math.min(prev + VISIBLE_STEP, catList.length));
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [visibleCount, catList.length, isLoading]);

    const truncate = (text, limit = 75) => {
        if (!text) return '';
        return text.length > limit ? text.substring(0, limit) + '...' : text;
    };

    return (
        <Box paddingTop={{ base: '70px', md: '91px' }} backgroundColor='#000' className='blog_listing_new'>
            <MetaTitle 
                title="Blog | Perpetua Fitness - Expert Fitness & Training Advice"
                content="Explore our fitness blog for expert training tips, nutrition advice, and health insights. Stay informed with the latest from Perpetua Fitness coaches and athletes."
                metaTitle="Blog | Perpetua Fitness"
                url="https://perpetua.ie/blog"
                metaType="website"
            />
            <Box>
                <Container maxW='container.xl'>
                    <BlogSearchForm />
                </Container>
            </Box>
            
            <Box paddingTop={{ base: '40px', md: '80px' }} paddingBottom={{ base: '40px', md: '60px' }}>
                <Container maxW='container.xl'>

                    {/* Blog listing sections start here */}

                    {isLoading ? (
                        // Show skeleton placeholders while loading initial categories
                        Array.from({ length: 3 }).map((_, categoryIndex) => (
                            <Box paddingTop={{ base: '40px', md: '60px' }} key={`skeleton-cat-${categoryIndex}`}>
                                <Flex alignItems='center' justifyContent='space-between' flexDirection={{ base: 'column', md: 'row' }} gap={{ base: '15px', md: '0' }}>
                                    <Box width='100%'>
                                        <Skeleton height='40px' width={{ base: '200px', md: '300px' }} marginBottom='10px' />
                                        <Skeleton height='20px' width={{ base: '150px', md: '250px' }} />
                                    </Box>
                                    <Skeleton height='20px' width='80px' />
                                </Flex>
                                <SimpleGrid columns={{ sm: 1, md: 2, xl: 3 }} spacing={{ base: 4, md: 6 }} paddingTop={{ base: '30px', md: '40px' }}>
                                    {Array.from({ length: 3 }).map((_, i) => (
                                        <Box key={`skeleton-blog-${categoryIndex}-${i}`} marginBottom={{ base: '20px', md: '40px' }}>
                                            <Skeleton height={{ base: '180px', md: '200px' }} borderRadius='md' />
                                            <Flex alignItems='center' justifyContent='space-between' paddingTop='20px'>
                                                <Skeleton height='20px' width='120px' />
                                                <Skeleton height='20px' width='80px' />
                                            </Flex>
                                            <SkeletonText mt='4' noOfLines={2} spacing='4' skeletonHeight='2' />
                                        </Box>
                                    ))}
                                </SimpleGrid>
                            </Box>
                        ))
                    ) : (
                        catList.slice(0, visibleCount).map((item, index) => {
                            const blogs = blogsByCategory[item.slug] || [];
                            const blogItems = Array.isArray(blogs) ? blogs : (blogs && blogs.data ? blogs.data : []);
                            return (
                                <Box paddingTop={{ base: '40px', md: '60px' }} key={item.slug || index}>
                                    <Flex alignItems='center' justifyContent='space-between' flexDirection={{ base: 'column', md: 'row' }} gap={{ base: '15px', md: '0' }}>
                                        <Box width='100%'>
                                            <Heading title={item.title} variant='medium' color='#fff' />
                                            <Text title={truncate(item.meta_description)} color='#fff' textTransform='uppercase' />
                                        </Box>
                                        <Link href={'/blog/category/' + item.slug} display='flex' alignItems='center' fontSize={{ base: '14px', md: '16px' }} fontFamily='poppins' gap='7px' color='#fff' whiteSpace='nowrap'>
                                            View All <i className="bi bi-arrow-right"></i>
                                        </Link>
                                    </Flex>
                                    <SimpleGrid columns={{ sm: 1, md: 2, xl: 3 }} spacing={{ base: 4, md: 6 }} paddingTop={{ base: '30px', md: '40px' }}>
                                        {blogItems.length > 0 ? (
                                            blogItems.slice(0, 3).map((b, i) => (
                                                <Box key={b.id || i} marginBottom={{ base: '20px', md: '40px' }}>
                                                    <BlogCard1
                                                        image={b && b.image_path && b.image_path !== 'null' ? b.image_path : `${process.env.REACT_APP_CDN_URL}images/no-image.webp`}
                                                        heading={b.title || b.heading || ''}
                                                        date={b.created_at ? moment(b.created_at).format('MMMM Do YYYY') : ''}
                                                        link={b.slug ? '/blog/' + b.slug : '#'}
                                                        tag={item.title}
                                                    />
                                                </Box>
                                            ))
                                        ) : (
                                            <>
                                                {/* no blogs for this category yet - optionally show placeholders */}
                                            </>
                                        )}
                                    </SimpleGrid>
                                </Box>
                            );
                        })
                    )}
                </Container>
            </Box>
        </Box>
    )
}

export default BlogListingNew;

import React, { useEffect, useState } from 'react';
import { Box, Image, Container, Flex, HStack, Link, Text as PText, Spinner, Center, SimpleGrid } from '@chakra-ui/react';
import Text from '../component/SubHeading/SubHeading';
import Heading from '../component/Heading/Heading';
import { Helmet } from 'react-helmet';
import MetaTitle from './MetaTitle';
import * as Style from '../component/Style/Blog.style';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import moment from 'moment';
import BlogCard1 from '../component/Blog/BlogCard1';

const BlogDeatilsNew = () => {


    const [blogDetails, setBlogDetails] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const { slug } = useParams();
    const [latestBlog, setLatestBlog] = useState([]);
    const [potCast, setPotCast] = useState([]);
    const [notFound, setNotFound] = useState(false);

    const [pageSlug, setPageSlug] = useState(null);

    const createPageSlug = (catDetails) => {
        const pageListData = {
            'crossfit': 'crossfit-dublin',
            'hyrox': 'hyrox-dublin',
            'nutrition': 'nutrition-coaching-dublin',
            'online-training': 'online-programing',
            'personal-training': 'personal-training',
            'podcast': 'podcast',
            'prepost-natal': 'pregnancy-exercise-dublin',
            'ride': 'spin-class-dublin',
            'rumble': 'boxing-class-dublin',
            'tread-shred': 'treadandshred',
            'golf': 'golf-fitness-training-dublin',
            'corporate-wellness': 'corporate-wellness'
        };

        if (pageListData.hasOwnProperty(catDetails.slug)) {
            setPageSlug(pageListData[catDetails.slug]);
        }
    };

    useEffect(() => {
        axios({
            method: 'get',
            url: process.env.REACT_APP_ADMIN_API_BASE_URL + '/blogs/single',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json'
            },
            params: {
                slug: slug
            },

        }).then(response => {
            const dataItem = response && response.data && response.data.data && response.data.data[0] ? response.data.data[0] : null;
            if (dataItem) {
                setNotFound(false);
                setBlogDetails(dataItem);
                createPageSlug(dataItem.category);
                // podcast_link may be null/undefined — guard before Object.entries
                if (dataItem.podcast_link && typeof dataItem.podcast_link === 'object') {
                    const objectArray = Object.entries(dataItem.podcast_link);
                    setPotCast(objectArray);
                } else {
                    setPotCast([]);
                }


                // latest blog
                setIsLoading(true);
                axios({
                    method: 'get',
                    url: process.env.REACT_APP_ADMIN_API_BASE_URL + '/blogs/latest',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json'
                    },
                    params: {
                        num_of_post: 3,
                        except_slug: slug,
                        cat_slug: dataItem.category.slug ? dataItem.category.slug : ''
                    },

                }).then(response => {
                    setLatestBlog(response.data);
                    setIsLoading(false);                    
                }).catch(error => {
                    console.log(error);
                    setIsLoading(false);
                });

            } else {
                setNotFound(true);
                setBlogDetails({});
                setPotCast([]);
            }
            setIsLoading(false);



        }).catch(error => {
            console.log(error);
            setIsLoading(false);
        });

    }, [slug]);   

    // compute absolute image URL and page URL for meta tags
    const absoluteImagePath = blogDetails.image_path
        ? (blogDetails.image_path.startsWith('http') ? blogDetails.image_path : `${process.env.REACT_APP_CDN_URL}${blogDetails.image_path}`)
        : null;
    const pageUrl = (typeof window !== 'undefined' && window.location) ? window.location.href : null;

    if (isLoading) {
        return (
            <Box padding='91px 0 0' backgroundColor='#000'>
                <Center minH='50vh'>
                    <Spinner
                        thickness='2px'
                        speed='0.65s'
                        emptyColor='gray.200'
                        color='#d12c41'
                        size='xl'
                    />
                </Center>
            </Box>
        );
    }

    if (notFound) {
        return (
            <Box padding='91px 0 0' backgroundColor='#000' minH='70vh'>
                <Container maxW='container.xl'>
                    <Center flexDirection='column' minH='60vh' gap='20px'>
                        <Heading title='404' variant='large' color='#d12c41' />
                        <Heading title='Blog Not Found' variant='medium' color='#fff' />
                        <Text title='The blog post you are looking for does not exist.' color='#fff' />
                        <Link href='/blog' style={{ marginTop: '20px' }}>
                            <Box as='button' bg='#d12c41' color='#fff' padding='12px 30px' borderRadius='5px' fontFamily='poppins' fontSize='16px' _hover={{ bg: '#b02335' }}>
                                Back to Blog
                            </Box>
                        </Link>
                    </Center>
                </Container>
            </Box>
        );
    }

    return (
        <Box padding='91px 0 0' backgroundColor='#000'>
            <Container maxW='container.xl'>
                {(blogDetails.meta_title || blogDetails.meta_description || blogDetails.meta_keyword || absoluteImagePath) && (
                    <>
                        <MetaTitle
                            title={blogDetails.meta_title || blogDetails.title}
                            content={blogDetails.meta_description}
                            metaTitle={blogDetails.meta_title}
                            metaKeyword={blogDetails.meta_keyword}
                            imagePath={absoluteImagePath}
                            url={pageUrl}
                            metaType="article"
                        />
                    </>
                )}

                {/* <Image src='/images/blog_banner_new_listing_.webp' alt='blog_banner_new_listing' height='600px' width='100%' objectFit='cover' marginTop='40px' borderRadius='15px' /> */}

                {blogDetails.title &&
                    <Heading title={blogDetails.title} variant='medium' color='#fff' width='' textAlign='center' padding='40px 0 10px' as='h1' />
                }
                <Flex alignItems='center' justifyContent='center' paddingTop='20px' gap='10px'>
                    <Box>
                        {/* <Text title='CROSSFIT' color='#fff' textTransform='uppercase' /> */}
                        <Flex color='#fff' fontSize='16px' fontFamily='poppins' gap='8px'>
                            <i className="bi bi-clock" ></i>
                            {blogDetails.updated_at ? moment(blogDetails.updated_at).format('MMMM Do YYYY') : ''}
                        </Flex>
                    </Box>
                    <Text title="|" padding='0 10px' color='#fff' fontSize={{ sm: '14px', md: '16px' }} />
                    {blogDetails.excerpt && blogDetails.coach_ids &&
                        <Link href={blogDetails.coach_ids ? `/team-all-classes/${blogDetails.coach_ids.slug}` : ''}>
                            <HStack gap='10px'>
                                <Image src={blogDetails.coach_ids?.image || `${process.env.REACT_APP_CDN_URL}images/team-listing-defult.webp`} alt='' height='35px' width='35px' borderRadius='50%' objectFit='cover' objectPosition='top' />
                                <Heading title={blogDetails.excerpt} variant='smallheading' color='#fff' />
                            </HStack>
                        </Link>
                    }
                </Flex>

                {blogDetails.subtitle &&
                    <Text title={blogDetails.subtitle} color='#fff' textAlign='center' padding='0 0 10px' />
                }

                {blogDetails.podcast_link !== null &&
                    <Style.BlogAppInfo>
                        <Box display='flex' flexDirection='row' /* flexWrap='wrap' */ gap='30px' alignItems='center' textAlign='center' padding={{ sm: "30px 15px 20px", md: '40px 15px' }} justifyContent='center'>
                            {potCast.map((eachRow, i, arr) => (
                                <React.Fragment key={i}>
                                    {eachRow && eachRow[1] && (
                                        <>
                                            <Link href={eachRow[1].link} isExternal>
                                                <Style.BlogAppImage alt={eachRow[1].title} src={eachRow[1].social_logo} paddingBottom={{ sm: '15px', md: '20px', lg: '0' }} />
                                            </Link>
                                            {(arr.length - 1) > i && (
                                                <PText height={{ sm: '0px', md: "75px" }} borderLeft={{ sm: '0px', md: "2px solid LightGrey" }} title={i} />
                                            )}
                                        </>
                                    )}
                                </React.Fragment>
                            ))}
                        </Box>
                    </Style.BlogAppInfo>
                }

                {blogDetails.youtube_video_id &&
                    <Flex gap='15px' padding='30px 0px' alignItems='Center' justifyContent='Center' background='black'>
                        <Container maxW='container.xl' >
                            <Heading
                                title="Related Video"
                                variant="medium"
                                textTransform="uppercase"
                                textAlign="center"
                                padding={{ sm: '0px 120px 10px 0px', md: '0px 40px 0px 0px' }}
                                color='#fff'
                            />
                            <Flex alignItems='Center' justifyContent='Center' gap='30px' marginTop='30px' flexWrap='wrap' >
                                <Box width={{ md: '300px', sm: '100%' }} >
                                    <Box as='iframe' src={blogDetails.youtube_video_id} width={{ sm: '100%', md: '100%' }} height='550px' />
                                </Box>
                            </Flex>
                        </Container>
                    </Flex>
                }

                <Box className='htmlContent _blogdetails' dangerouslySetInnerHTML={{ __html: blogDetails.body || '' }} textAlign='center' marginTop='40px' color='#fff'></Box>

                {pageSlug &&
                <Box textAlign='center' paddingBottom='30px'>
                    <Style.ViewRelatedPage href={'/'+pageSlug}>View Related Page</Style.ViewRelatedPage>
                </Box>
                }
            </Container>
            <Container maxW='container.xl'>
            {latestBlog.status === true &&
                <>
                    {/* horizontal rule - use JSX style object */}
                    <hr style={{ border: 'none', height: '1px', backgroundColor: '#95909059', margin: '50px 0' }} />
                    <Heading title='Latest Blog' variant='large' color='#fff' textAlign='center' padding='20px 0 0' />
                    <SimpleGrid columns={{ sm: 1, md: 2, xl: 3 }} spacing={6} paddingTop='40px'>
                    {
                        latestBlog.data.map((item, index) => {
                        var img_path = '/images/blog-box.webp';
                        if (item.image_path !== 'null') { img_path = item.image_path; }
                        return(
                            <BlogCard1
                                key={index}
                                image={img_path}
                                heading={item.title}
                                date={moment(item.created_at).format('MMMM Do YYYY')}
                                link={item.slug ? '/blog/' + item.slug : '#'}
                                tag={item.category.title}
                            />
                        )
                    })
                    }
                    </SimpleGrid>
                </>
            }
            </Container>

            {/* Next Prev buttons */}
            {/* <Box borderTop='1px solid #3A3A3A' borderBottom='1px solid #3A3A3A' padding='30px 0'>
                <Container maxW='container.xl'>
                    <SimpleGrid columns={{ sm: '1', md: '2' }} spacing={6}>
                        <GridItem>
                            <NavLink to='#'>
                                <Flex alignItems='center' gap='15px'>
                                    <i class="bi bi-chevron-left" style={{ color: "#fff" }}></i>
                                    <Heading title='Perpetua Podcast - Balancing Health, Fitness & High Performance with Lubaya Baonga' variant='extrasmall' width='70%' color='#fff' />
                                </Flex>
                            </NavLink>
                            <Text title='September 16th 2025' color='#fff' padding='5px 0 0 30px' />
                        </GridItem>
                        <GridItem>
                            <NavLink to='#'>
                                <Flex alignItems='center' gap='15px' justifyContent='end' >
                                    <Heading title='Personal Training Tips to Get the Most Out of Your Sessions' width='65%' variant='extrasmall' color='#fff' textAlign='end' />
                                    <i class="bi bi-chevron-right" style={{ color: "#fff" }}></i>
                                </Flex>
                            </NavLink>
                            <Text title='August 27th 2025' textAlign='end' color='#fff' padding='5px 30px 0 0' />
                        </GridItem>
                    </SimpleGrid>
                </Container>
            </Box> */}
        </Box>
    )
}

export default BlogDeatilsNew;

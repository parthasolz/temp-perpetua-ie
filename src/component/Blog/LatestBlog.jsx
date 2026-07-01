import React from 'react';
import { Box, Container, SimpleGrid } from '@chakra-ui/react';
import * as Style from "../Style/Blog.style"
import moment from 'moment';
import Heading from '../Heading/Heading';
import BlogCard1 from './BlogCard1';


function LatestBlog(props) {

    return (
        <>
            <Box background={'#F0F0F0'} >
                <Container maxW="container.xl" >
                    <Heading title={props.title} textAlign="center" variant="extralarge" padding="40px 0px" />

                    <Style.BlogListEpisode>
                        <SimpleGrid columns={{ sm: '1', md: '3' }} spacing={6} >
                            {props.latestBlogs.map((item, index) => {

                                var img_path = '/images/blog-box.webp';
                                if (item.image_path !== 'null') { img_path = item.image_path; }

                                return (
                                    <BlogCard1
                                        key={index}
                                        image={img_path}
                                        height='260px'
                                        tag={item.category.title}
                                        date={moment(item.created_at).format('MMMM Do YYYY')}
                                        heading={item.title}
                                        link={'/blog/' + item.slug}
                                        white_color='#000 !important'
                                    />
                                )
                            })
                            }
                        </SimpleGrid>
                        {props.relatedPageSlug &&
                            <Box textAlign='center' marginTop='30px'>
                                <Style.ViewRelatedPage href={'/'+props.relatedPageSlug}>View Related Page</Style.ViewRelatedPage>
                            </Box>
                        }
                        {props.coachBlogsSeeMore &&
                            <Box textAlign='center' marginTop='30px'>
                                <Style.ViewRelatedPage href={`/blog/by-coach/${props.coachBlogsSeeMore}`}>See more</Style.ViewRelatedPage>
                            </Box>
                        }
                    </Style.BlogListEpisode>
                </Container>
            </Box>
        </>
    )
}

export default LatestBlog;
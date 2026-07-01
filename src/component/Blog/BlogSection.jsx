import React, { useEffect, useState } from 'react';
import { Box, Flex, Container } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
// import BlogCard from './BlogCard';
import axios from 'axios';
import moment from 'moment';
import { useParams } from "react-router-dom";
import * as Style from './BlogCard.style';
import BlogCard1 from './BlogCard1';

function BlogSection(props) {
    const [isLoading, setIsLoading] = useState(true);
    const { slug } = useParams();
    const [latestBlog, setLatestBlog] = useState([]);

    

    useEffect(() => {

        setIsLoading(true);
        if(props.catSlug !==''){
            
            axios({

                method: 'get',
                url: process.env.REACT_APP_ADMIN_API_BASE_URL + '/blogs/latest',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                params: {
                    num_of_post: 3,
                    cat_slug: props.catSlug
                },
    
            }).then(response => {
                if (response.data.status) {
                    setLatestBlog(response.data.data);
                    setIsLoading(false);
                }
    
            }).catch(error => {
                console.log(error);
                setIsLoading(false);
            });
        }
        
        

    }, [props.catSlug]);

    if(props.catSlug === ''){ return null; }
    if(latestBlog.length<1){ return null; }
    

    return (
        <Box padding={{ sm: '20px 0px', md: '50px 0px' }} borderTop='1px solid #d8d8d8'>
            <Container maxW='container.xl'>
                <Box textAlign='center' marginBottom='30px'>
                    <Heading title="Latest Blog" lineHeight='1' variant='medium'></Heading>
                </Box>
                <Flex display={{sm:"grid"}} gridTemplateColumns={{sm:"1fr", md:"1fr 1fr", lg:'1fr 1fr 1fr'}} justifyContent={{ sm: 'center' }} gap={{ sm: 15, md: 30 }} flexDirection={{ sm: 'column', md: 'row' }}>
                    {latestBlog.map((item, index) => {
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
                                // taglink={'/blog/category/' + item.category.slug}
                                white_color='#000 !important'
                            />
                        )
                    })
                    }
                </Flex>
                <Box textAlign='center' marginTop='30px'>
                    <Style.ViewAll href={'/blog/category/' + props.catSlug}>View All Blogs</Style.ViewAll>
                </Box>
            </Container>
        </Box>

    );
}
export default BlogSection;

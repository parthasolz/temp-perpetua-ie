import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Box, Image } from '@chakra-ui/react';
import BlogCard1 from './BlogCard1';
import axios from 'axios';
import moment from 'moment';
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";

// import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
// import "./OwlCarousel.css";
const OwlCarousel = lazy(() => import('react-owl-carousel'));

const BlogCarousel = () => {

    const [windowSize, setWindowSize] = useState([
        window.innerWidth,
        window.innerHeight,
    ]);

    const [categoryDetails, setCategoryDetails] = useState({});
    const [blogsByCategory, setBlogsByCategory] = useState([]);

    useEffect(() => {
        const handleWindowResize = () => {
            setWindowSize([window.innerWidth, window.innerHeight]);
        };

        window.addEventListener('resize', handleWindowResize);

        return () => {
            window.removeEventListener('resize', handleWindowResize);
        };
    });
    const rowMargin = (windowSize[0] / 3) / 2;
    const rowMarginSm = (windowSize[0] / 3) - 50;

    useEffect(() => {

        // Step 1: Fetch category details
        axios({
            method: 'get',
            url: `${process.env.REACT_APP_ADMIN_API_BASE_URL}/blogs/categories/single`,
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            params: {
                slug: 'crossfit', // Use slug to fetch category
            },
        })
            .then((response) => {
                const categoryData = response.data?.data || {};
                console.log('Category details:', categoryData);

                setCategoryDetails(categoryData);

                if (categoryData.id) {
                    console.error('Failed to fetch blogs for category');
                    axios({
                        method: 'get',
                        url: `${process.env.REACT_APP_ADMIN_API_BASE_URL}/blogs/filter`,
                        headers: {
                            'Content-Type': 'application/json',
                            Accept: 'application/json',
                        },
                        params: {
                            category_by_id: 'crossfit',
                        },
                    })
                        .then((res) => {
                            if (res.data && res.data.status) {
                                console.log('Blogs:', res.data.data);
                                setBlogsByCategory(res.data.data.data || []);
                            }
                        })
                        .catch((err) => {
                            console.error('Failed to fetch blogs for category', err);
                        });
                }
            })
            .catch((error) => {
                console.error('Error fetching category:', error);
            });
    }, []);

    return (
        <>

            <Box padding={{ sm: "50px 0 0", md: "60px 0 0" }} className='blog_lisiting_carousel'>
                <Box>
                    <Suspense fallback={"Loading.."}>
                        <OwlCarousel className='owl-carousel' loop nav dots={false} autoplay={true} margin={10} stagePadding={50} autoplayTimeout={7000} responsive={{ 0: { items: 1, stagePadding: 40 }, 480: { items: 2, stagePadding: 100 }, 1000: { items: 2, stagePadding: 240 } }} navText={[
                            '<i class="bi bi-chevron-left"></i>',
                            '<i class="bi bi-chevron-right"></i>']}>

                            {blogsByCategory && blogsByCategory.length > 0 ? (
                                blogsByCategory.map((b, i) => (
                                    <BlogCard1
                                        key={b.id || i}
                                        image={b && b.image_path && b.image_path !== 'null' ? b.image_path : `${process.env.REACT_APP_CDN_URL}images/no-image.webp`}
                                        heading={b.title || b.heading || ''}
                                        date={b.created_at ? moment(b.created_at).format('MMMM Do YYYY') : ''}
                                        link={b.slug ? '/blog/' + b.slug : '#'}
                                        tag={categoryDetails.title}
                                        width='80%'
                                    />
                                ))
                            ) : (
                                <p>No blogs found for this category.</p>
                            )}

                            {/* <BlogCard1 image='./images/new_listing_img.webp' heading='Joining the CrossFit Dublin Community 1' width='80%' />
                            <BlogCard1 image='./images/new_listing_img.webp' heading='Joining the CrossFit Dublin Community 2' width='80%' />
                            <BlogCard1 image='./images/new_listing_img.webp' heading='Joining the CrossFit Dublin Community 3' width='80%' />
                            <BlogCard1 image='./images/new_listing_img.webp' heading='Joining the CrossFit Dublin Community 4' width='80%' />
                            <BlogCard1 image='./images/new_listing_img.webp' heading='Joining the CrossFit Dublin Community 5' width='80%' />
                            <BlogCard1 image='./images/new_listing_img.webp' heading='Joining the CrossFit Dublin Community 6' width='80%' /> */}
                        </OwlCarousel>
                    </Suspense>
                </Box>
            </Box>
        </>
    )
}

export default BlogCarousel;

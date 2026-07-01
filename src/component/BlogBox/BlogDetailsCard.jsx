import React from 'react';
import { Box } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import * as Style from './BlogDetailsCard.style';



function BlogDetailCard(props) {
  return (
    <Style.BlogListingInfo>
        <Style.BlogListingImage 
        height={props.height}
        backgroundImage={props.uri}
        ></Style.BlogListingImage>
        <Box>
            <Style.BlogListingContent >   
                <Heading title={props.title} lineHeight='1' variant='extrasmall'></Heading>
                <Heading title={props.date} lineHeight='1' variant='smallheading'></Heading>
            </Style.BlogListingContent>
        </Box>
    
    </Style.BlogListingInfo>
       
  );
}
export default BlogDetailCard;
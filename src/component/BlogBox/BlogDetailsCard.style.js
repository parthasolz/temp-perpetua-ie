import { Box, Flex } from '@chakra-ui/react'
import styled from "@emotion/styled/macro";


export const BlogListingInfo = styled(Flex)(props =>({
    flexDirection: 'column',
    border: '1px solid',
    borderColor:'LightGrey'
}))

export const BlogListingImage = styled(Box)(props =>({
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    width:'100%'
}))

export const BlogListingContent = styled(Flex)(props =>({
    flexDirection: 'column',
    gridGap: '10px' ,
    padding:'20px 10px',
    backgroundColor:'white'
}))
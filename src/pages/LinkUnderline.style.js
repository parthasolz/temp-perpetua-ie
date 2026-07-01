import {  Link } from "@chakra-ui/react";
import styled from "@emotion/styled/macro";

export const ButtonLinkUnderline = styled(Link)(props => ({
    ":hover": {
        textDecoration: 'none'
    }
   
}))

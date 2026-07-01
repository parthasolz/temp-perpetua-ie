import React from 'react';
import * as Style from './Aminitybox.style';
import Text from '../SubHeading/SubHeading';
import LazyLoad from "react-lazy-load";
import { Box } from '@chakra-ui/react';
const AminityBox = (props) => {
    return (
        <>
            <Style.AminityBox>
                <Style.AminityIconWrapper>
                    <LazyLoad offset={300}>
                        <Style.AminityIcon src={props.Icon} alt={props.alt} />
                    </LazyLoad>
                </Style.AminityIconWrapper>
                <Style.AminityRightContentWrapper>
                    <Style.AminityHeading color='#fff' fontSize='30px' marginBottom='15px' >{props.Heading}</Style.AminityHeading>
                    <Text title={props.Description} as='p' fontSize="14px" color='#fff' fontWeight='300' />
                </Style.AminityRightContentWrapper>
            </Style.AminityBox>
        </>
    )
}

export default AminityBox;

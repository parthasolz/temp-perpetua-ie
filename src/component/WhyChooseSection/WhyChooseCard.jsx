import React from 'react';
import * as Style from './WhyChooseCard.style';
import { Image } from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from '../SubHeading/SubHeading';

function WhyChooseCard(props){
    return(
        <>
            <Style.WhyChooseCardInfo>
                {props.Imguri && <Style.WhyChooseCardImage>
                     <Image src={props.Imguri} width='100%'/>
                </Style.WhyChooseCardImage> }
                <Style.WhyChooseCardContent>
                    <Heading variant='extrasmall' title={props.title} as='h4' padding='0px 0px 10px'></Heading>
                    <Text as='p' title={props.paragraph} color='Deepgre'></Text>
                </Style.WhyChooseCardContent>
            </Style.WhyChooseCardInfo>   
         
        </>
    )
}

export default WhyChooseCard;

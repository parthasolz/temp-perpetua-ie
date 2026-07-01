import React from "react";
import * as Style from './InbodyBox.style';
import Heading from "../Heading/Heading";
import Text from "../SubHeading/SubHeading";
import {Link,Select,Stack,} from '@chakra-ui/react';
import Button from '../Button/CustomeButton';

const InBodyBox = (props) => {
    return (
        <>
            {props.InBodyBoxs.map((Item)=>{
                return( 
                <Style.InBodyBottomBox className='wow animate fadeInUp'>
                    <Style.InBodyBoxImage backgroundImage={Item.Image}></Style.InBodyBoxImage>

                    <Style.InBodyBoxContent>
                        <Style.InBodyBoxContentWraper>
                            <Heading variant='small' as='h2' title={Item.Heading} color='white'></Heading>
                            <Text as='p' title={Item.Paragraph} color='white'></Text>
                            {Item.isdropdown &&
                            <Stack direction={['column']} spacing='24px'  position='relative' marginTop='25px'>
                                <Select placeholder='-- Select a Locaton --' borderRadius='0'height='50px'  color='black' fontSize='18px' textTransform='uppercase' name="option" background='white' >
                                    <option value='InBody' padding='8px 0px' color="white">WINDMILL LANE</option>
                                    <option value='Lean3'>LENNOX STREET</option>
                                </Select>
                            </Stack>}
                        </Style.InBodyBoxContentWraper>

                        <Link href={Item.link} marginTop='20px' display='inline-block'>
                            <Button title={Item.buttonTitle}/>
                        </Link>

                    </Style.InBodyBoxContent>

                </Style.InBodyBottomBox> 
                )
            })}
        </>
    )
}
export default InBodyBox;
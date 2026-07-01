import React from 'react';
import Marquee from "react-fast-marquee";
import Heading from '../Heading/Heading';
import { ListItem, UnorderedList, } from '@chakra-ui/react';
import './marquee.css';

const HomePageMarquee = (props) => {

    const marqueItemData = ["BLACK FRIDAY 20% OFF 3, 5 & 10 STUDIO CREDIT PACKS", "USE CODE BF20", "BLACK FRIDAY 20% OFF 3, 5 & 10 STUDIO CREDIT PACKS", "USE CODE BF20"];

    return (
        <Marquee className='homeMarqueePanel' speed='100' backgroundColor='red'>
            <UnorderedList>
                {props.marqueItem ?
                    props.marqueItem.map((item, index) => {
                        return (
                            <ListItem
                                key={index}
                                display='inline-block'
                                padding='0px 20px'
                                position='relative'
                            >
                                <Heading title={item} color='white' variant='extrasmall'></Heading>
                            </ListItem>
                        )
                    })
                    :
                    marqueItemData.map((item, index) => {
                        return (
                            <ListItem
                                key={index}
                                display='inline-block'
                                padding='0px 20px'
                                position='relative'
                            >
                                <Heading title={item} color='white' variant='extrasmall' ></Heading>
                            </ListItem>
                        )
                    })
                }
            </UnorderedList>
            <UnorderedList>

                {props.marqueItem ?
                    props.marqueItem.map((item, index) => {
                        return (
                            <ListItem
                                key={index}
                                display='inline-block'
                                padding='0px 20px'
                                position='relative'
                            >
                                <Heading title={item} color='white' variant='extrasmall' ></Heading>
                            </ListItem>
                        )
                    })
                    :
                    marqueItemData.map((item, index) => {
                        return (
                            <ListItem
                                key={index}
                                display='inline-block'
                                padding='0px 20px'
                                position='relative'
                            >
                                <Heading title={item} color='white' variant='extrasmall'></Heading>
                            </ListItem>
                        )
                    })
                }

            </UnorderedList>
        </Marquee>
    )
}

export default HomePageMarquee;

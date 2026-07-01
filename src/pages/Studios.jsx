import React, {useEffect} from 'react';
import {Box, Stack, Image, Container, Link} from '@chakra-ui/react';
import StudioCard from '../component/Studios/StudioCard';
import * as Style from './LinkUnderline.style';
import StudioPricingWraper from '../component/Pricing/StudioPricingWaper';
import MetaTitle from './MetaTitle';
import WOW from 'wowjs';

function Studios(){

    useEffect(() => {
        new WOW.WOW({
          live: true,
          offset: 0,
          mobile: true,
        }).init();
      }, [])

    return(
        <>
            <MetaTitle title='Studios | Perpetua Fitness'/>
            <Box p={{sm:'50px 0px', md:'100px 0px', xl:'100px 70px'}} >
                <Container maxW='container.xl' >   
                   <StudioPricingWraper />
                </Container> 
            </Box>

            <Box backgroundColor='black'>
                <Stack direction={{sm:"column", md:"row"}} padding={{sm:'50px 0px', md:'0px' }} spacing='0px' >
                    <Box w={{sm:"100%", md:"50%"}}>
                        <Style.ButtonLinkUnderline href="/ride" >
                            <StudioCard 
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/Ride-Studio.webp')`}
                                title="Ride"
                                textTransform='uppercase'
                                height={{ sm:'400px', md:'450px', lg:'550px',xl:'550px'}}
                                
                            />
                        </Style.ButtonLinkUnderline>
                    </Box>
                    <Box w={{sm:"100%", md:"50%"}}>
                        <Style.ButtonLinkUnderline href="/tread-and-shred">
                            <StudioCard 
                                bg={`url('${process.env.REACT_APP_CDN_URL}images/Sweat-studio.webp')`}
                                title="Sweat"
                                textTransform='uppercase'
                                height={{ sm:'400px', md:'450px', lg:'550px',xl:'550px'}}
                            />
                        </Style.ButtonLinkUnderline>
                    </Box>
                </Stack>
            </Box> 
           
        </>
    )
}

export default Studios;
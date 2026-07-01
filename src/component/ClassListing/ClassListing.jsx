import React from 'react';
import {Flex,Container,Box} from '@chakra-ui/react';
import Heading from '../Heading/Heading';
// import ClassCard from '../Classcard/ClassCard';
import ClasscardV2 from '../Classcard/ClasscardV2';
import * as Style from './ClassListing.style';

function ClassListing(props){

  return (
   <>
        <Flex 
            p={{sm:'30px 0px', md:'50px 0px'}}
            backgroundColor='black'
            borderTop='1px solid #232323'
            borderBottom='1px solid #232323'
        >
            <Container maxW={"container.xl"}>
                <Box textAlign='left'>
                    <Heading 
                        marginBottom='50px' 
                        variant="medium"
                        title={props?.title ? props.title : "Make Your Move"}
                        className='wow animate fadeInUp' 
                        color='#fff'
                        >
                    </Heading>
                </Box>
                <Style.ClasslistingBody>
                    <ClasscardV2
                        width={{lg:'31%',md:'46%',sm:'100%'}}
                        title='CROSSFIT'
                        subtitle='COACHING. COMMUNITY. PASSION'
                        imageUri={process.env.REACT_APP_CDN_URL+'images/home_crossfit.webp'}
                        link="/crossfit-dublin"
                        margin="0"
                        transform="uppercase"
                        alt="crossfit - perpetua fitness"
                        objectFit='cover'
                        objectPosition='center'
                    />
                    <ClasscardV2
                        width={{lg:'31%',md:'46%',sm:'100%'}}
                        title='STUDIOS'
                        subtitle='DUBLINS BEST BOUTIQUE STUDIO EXPERIENCE'
                        imageUri={process.env.REACT_APP_CDN_URL+'images/home_studios.webp'}
                        link="/fitness-classes-dublin"
                        margin={{lg:'60px 0px 0px', md:'60px 0px 0px', sm:'30px 0px 0px'}}
                        transform="uppercase"
                        alt="studios - perpetua fitness"
                        objectFit='cover'
                        objectPosition='center'
                    />
                    <ClasscardV2
                        width={{lg:'31%',md:'46%',sm:'100%'}}
                        title='Personal Training '
                        subtitle='WE KNOW EXACTLY WHAT IT TAKES TO GET RESULTS'
                        imageUri={process.env.REACT_APP_CDN_URL+'images/online_training.webp'}
                        link="/personal-training-dublin"
                        margin={{lg:'120px 0px 0px', md:'0px', sm:'30px 0px 0px'}}
                        transform="uppercase"
                        alt="personal - perpetua fitness"
                        objectFit='cover'
                        objectPosition='center'
                    />
                    <ClasscardV2
                        width={{lg:'31%',md:'46%',sm:'100%'}}
                        title='JUSTGYM'
                        subtitle='FULLY EQUIPPED GYM'
                        imageUri={process.env.REACT_APP_CDN_URL+'images/home_justgym.webp'}
                        link="/luxury-gym-dublin-city-centre"
                        margin={{lg:'0px 0px 0px', md:'60px 0px 0px', sm:'30px 0px 0px'}}
                        transform="uppercase"
                        alt="justgym - perpetua fitness"
                        objectFit='cover'
                        objectPosition='center'
                    />
                    <ClasscardV2
                        width={{lg:'31%',md:'46%',sm:'100%'}}
                        title='Hyrox'
                        subtitle='THE WORLD SERIES OF FITNESS RACING'
                        imageUri={process.env.REACT_APP_CDN_URL+'images/home_hyrox.webp'}
                        link="/hyrox-dublin"
                        margin={{lg:'60px 0px 0px', md:'60px 0px 0px', sm:'30px 0px 0px'}}
                        transform="uppercase"
                        alt="hyrox - perpetua fitness"
                        objectFit='cover'
                        objectPosition='center'
                    />
                    <ClasscardV2
                        width={{lg:'31%',md:'46%',sm:'100%'}}
                        title='Online Training'
                        subtitle='The Best Online Program By Experienced Coaches'
                        imageUri={process.env.REACT_APP_CDN_URL+'images/iphone.webp'}
                        link="/online-gym-programming"
                        margin={{lg:'120px 0px 0px', md:'60px 0px 0px', sm:'30px 0px 0px'}}
                        transform="uppercase"
                        alt="online-programing - perpetua fitness"
                        objectFit='cover'
                        objectPosition='center'
                    />
                </Style.ClasslistingBody>
            </Container>
        </Flex>
   </>
  )


}

export default ClassListing;

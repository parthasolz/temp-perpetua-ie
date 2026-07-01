import React from 'react'
import {Container,Link,Text, Image, Box} from '@chakra-ui/react';
import * as Style from './LandingStyle.style';
import MetaTitle from '../pages/MetaTitle';


const UnbrokinLandingpage = () => {
  return (
    <>
        <MetaTitle title='Unbroken Powered by lululemon  | Perpetua Fitness' />
          
        {/* <Style.PageBanner backgroundImage={{sm:`url(/images/Unbroken_lululemon_banner.webp)` ,md:`url(/images/Unbroken_lululemon_banner.webp)`}} href="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108127" target='_blank'></Style.PageBanner> */}

        <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108127' isExternal='true'>
            <Image src='/images/Unbroken_lululemon_banner_mob.webp' display={{sm:"block", md:"none"}} width='100%' objectCover='cover' />
            <Image src='/images/Unbroken_lululemon_banner.webp' display={{sm:"none", md:"block"}} width='100%' objectCover='cover' />
        </Link>

        <Style.CenterContent>
            <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                <Style.CenterContentWrapper marginBottom='20px'>
                    <Style.CenterContentHeader>
                        <Style.h2 variant='medium' title='Get ready to go Unbroken Empowered by lululemon!' />
                        <Style.h2 variant='medium' title={<Box>OCTOBER 4-11<sup>th</sup></Box>} margin='0 auto'/>
                        <Style.p title='8 Studio Classes. 8 Days. Empowered by lululemon.' fontSize={{lg:'16px', xl:'18px'}}/>
                    </Style.CenterContentHeader>
                    <Style.p title='Complete the challenge and take home your exclusive lululemon prize!'></Style.p>
                    <Style.p title='You don’t want to miss this one.'></Style.p>
                </Style.CenterContentWrapper>
                <Style.pageButton href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108127' target='_blank'>I’m ready</Style.pageButton>
            </Container>
        </Style.CenterContent>

        <Style.midContent>
            <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                <Style.midcontentWrapper alignItems='center !important'>
                    <Style.imageBox>
                        <Style.image alt='image' src={process.env.REACT_APP_CDN_URL+"images/UB-left-image.webp"}/>
                    </Style.imageBox>
                    <Style.contentBox>
                        <Style.h2 variant='small' title='Want to know what it takes to complete the challenge and earn your reward?' marginBottom='20px'/>
                        <Style.pointList>
                            <Style.pointlistItem>Grab your Unbroken Challenge Pack <Link href="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108127" textDecoration='underline' target='_blank'>here</Link> and use it to book into class every day from October 4-11<sup>th</sup>.</Style.pointlistItem>
                            <Style.pointlistItem>Hit the studio every day and make sure you get your Unbroken Card stamped at Front of House every time you check in for class</Style.pointlistItem>
                            <Style.pointlistItem>On Day 8, if you’ve completed the challenge, you’ll trade your fully stamped Unbroken Card for an exclusive lululemon prize.</Style.pointlistItem>
                            <Style.pointlistItem>For everyone that takes part, we’ll be hosting our Unbroken Closing Party in Windmill Lane on Saturday, October 11<sup>th</sup> - so you can celebrate all your hard work over the challenge and debrief with the rest of our community. SAVE THE DATE!</Style.pointlistItem>

                        </Style.pointList>
                        <Style.pageButton href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108127' target='_blank' marginTop='25px'>GO UNBROKEN</Style.pageButton>
                    </Style.contentBox>
                </Style.midcontentWrapper>
            </Container>
        </Style.midContent>

        <Style.faqSection>
            <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                <Style.h2 variant='extralarge' title='FAQS' textAlign='center' />
                <Style.p title='Check out our FAQ below for all the juicey details:' fontSize='18px' paddingBottom='30px' textAlign='center'/>

                <Style.faqBox allowToggle>
                    <Style.faqItem >
                        <Style.itemButton>
                            <Style.h2 variant='extrasmall' title="What is Unbroken?"/>
                            <Style.itemIcon/>
                        </Style.itemButton>
                        <Style.itemArea>
                            <Text fontFamily='Poppins' fontSize='16px'>Challenge yourself, move with intention and become a part of something bigger (with a spicy reward at the end!). Unbroken began back in 2020, with the goal of encouraging you to find your limits and exceed them. We invite you to smash 8 studio classes in 8 days. Your Unbroken Challenge pack includes Tread & Shred, Ride, Rumble and HYROX! The perfect way to kickstart your fitness routine and find your new drive. Get sweaty, challenge yourself in different classes and get to know new coaches (really well!).</Text>

                            <Text fontFamily='Poppins' fontSize='18px' fontWeight='bold' marginTop='15px'>How it works:  </Text>
                            <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>Grab your UNBROKEN Class pack - 8 credits for €98 <Link href="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108127" textDecoration='underline' target='_blank'> here </Link> and use it to book into one class each day from October 4-11<sup>th</sup>. This is the perfect chance to try out different classes and coaches, while testing your own limits of discipline and motivation... Commit to yourself and smash your goals!</Text>
                            <Text fontFamily='Poppins' fontSize='16px' fontWeight='600' marginBottom='10px'>See how far you can get in the 8-day challenge! All participants are invited to our exclusive event on Day 8 in our Windmill Lane studio along with an exclusive lululemon prize.</Text>
                            
                            <Text fontFamily='Poppins' fontSize='16px' fontWeight='600' marginBottom='10px'>To participate in the challenge, you must purchase an Unbroken class pack. </Text>
                        </Style.itemArea>
                    </Style.faqItem>

                    <Style.faqItem >
                        <Style.itemButton>
                            <Style.h2 variant='extrasmall' title="Can I use my regular credits to take part?"/>
                            <Style.itemIcon/>
                        </Style.itemButton>
                        <Style.itemArea>
                            <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>Only classes attended under your 8 unbroken credits will count towards the challenge. All other studio credit packs and studio memberships will be put on hold while you complete the challenge.</Text>
                            <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>Save your regular credits for after!</Text>
                        </Style.itemArea>
                    </Style.faqItem>

                    <Style.faqItem >
                        <Style.itemButton>
                            <Style.h2 variant='extrasmall' title="What do I get for completing all 8 Days?"/>
                            <Style.itemIcon/>
                        </Style.itemButton>
                        <Style.itemArea>
                            <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>(Apart from bragging rights) </Text>
                            <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>Those who complete all 8 days, will receive an exclusive water bottle from lululemon! One of you will also be in with the chance to win a €500 lululemon voucher... keep your eyes and ears peeled!</Text>
                            <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px' fontWeight='500'>You’ll also be invited to purchase a Studio Membership at an incredible discount postchallenge... if you want to keep the good vibes going!</Text>
                            <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px' fontWeight='600'>You’ll also receive a ticket to our exclusive event on Day 8 in our Windmill Lane location where you’ll be able to recover and celebrate the end of the challenge!</Text>
                        </Style.itemArea>
                    </Style.faqItem>

                    <Style.faqItem >
                        <Style.itemButton>
                            <Style.h2 variant='extrasmall' title="What’s the ‘Unbroken’ party?"/>
                            <Style.itemIcon/>
                        </Style.itemButton>
                        <Style.itemArea>
                            <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>We’ll be hosting an exclusive Unbroken party for ALL of our studio guests in our Windmill Lane location. Whether you completed the challenge, took part or supported your studio buddy along the way, you’re invited. Keep an eye on your inbox for your e-invite!</Text>
                        </Style.itemArea>
                    </Style.faqItem>
                </Style.faqBox>    

            </Container>
        </Style.faqSection>

        <Style.CenterContent>
            <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                <Style.CenterContentWrapper>
                    <Style.CenterContentHeader>
                        <Style.h2 variant='medium' title='Terms & Conditions '/>
                        <Text fontFamily='Poppins' fontSize='18px' marginBottom='10px' marginTop='20px' fontWeight='700'>Do you accept the challenge?</Text>
                        <Text textAlign='left' fontFamily='Poppins' fontSize='16px' >UNBROKEN Class Packs are valid for use in all studio classes (Tread & Shred, Rhythm Ride, Ride45, Performance Ride, Rumble & HYROX) in both locations from October 4-11<sup>th</sup>. Credits cannot be extended or paused. You must use the UNBROKEN Class Credits to participate in the challenge and get your card stamped at reception every day. Any other studio credit packs and studio memberships will be paused while you complete the challenge.</Text>

                        <Text textAlign='left' fontFamily='Poppins' fontSize='16px'>Challenge pack valid for use in Ride, Tread & Shred, Rumble & HYROX classes in both Windmill Lane and Lennox Street locations.</Text>

                        <Text textAlign='left' fontFamily='Poppins' fontSize='16px'>To avail of your lululemon finisher prize, you must have completed all 8 days of the challenge AND gotten your card stamped for all 8 classes. Your stamp card will be traded in for your prize, so make sure you keep it safe & get it stamped!</Text>
                        
                    </Style.CenterContentHeader>
                </Style.CenterContentWrapper>
            </Container>
        </Style.CenterContent>
    </>
  );
}

export default UnbrokinLandingpage;
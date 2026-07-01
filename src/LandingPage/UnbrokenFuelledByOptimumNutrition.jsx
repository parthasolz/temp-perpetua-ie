import React from 'react';
import { Container, Link, Text, Image, Box, textDecoration } from '@chakra-ui/react';
import * as Style from './LandingStyle.style';
import MetaTitle from '../pages/MetaTitle';
import Button from '../component/Button/CustomeButton';

const UnbrokenFuelledByOptimumNutrition = () => {
    return (
        <>
            <MetaTitle title='Unbroken Fuelled By Optimum Nutrition | Perpetua Fitness' />

            <Box>
                <Link href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108229' target='_blank'>
                    <Image src='/images/UnbrokenFuelledbyOptimumNutrition.webp' alt='' width='100%' objectFit='cover' display={{ sm: "none", md: "block" }} />
                    <Image src='/images/UnbrokenFuelledbyOptimumNutrition_mb.webp' alt='' width='100%' objectFit='cover' display={{ sm: "block", md: "none" }} />
                </Link>
                <Box display='flex' alignItems='center' justifyContent='center' backgroundColor='#000' paddingBottom={{ sm: "30px", md: '50px', lg: "70px" }} >
                    <Link target='_blank' href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108229'>
                        <Button title='BUY NOW' minW={{ sm: "150px", md: '200px' }} />
                    </Link>
                </Box>
            </Box>
            <Style.CenterContent padding={{ sm: "40px 0 20px !important", md: "50px 0 30px" }}>
                <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                    <Style.CenterContentWrapper marginBottom='20px'>
                        <Style.CenterContentHeader>
                            <Style.h2 variant='medium' title='Get ready to go Unbroken Fuelled by Optimum Nutrition!' />
                            <Style.h2 variant='medium' title='JULY 11TH – JULY 18TH' margin='0 auto' />
                            <Style.p title='8 Studio Classes. 8 Days. Fuelled by Optimum Nutrition.' fontSize={{ lg: '16px', xl: '18px' }} />
                        </Style.CenterContentHeader>
                        <Style.p title='Commit to you and complete the challenge, with goodies for everyone throughout the challenge and prizes from Optimum Nutrition if you complete all 8 days' width={{sm:"90%", md:"70%", lg:"65%"}}></Style.p>
                        <Style.p title='You don’t want to miss this one.'></Style.p>
                    </Style.CenterContentWrapper>
                    <Style.pageButton href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108229' target='_blank'>GO UNBROKEN</Style.pageButton>
                </Container>
            </Style.CenterContent>

            <Style.midContent>
                <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                    <Style.midcontentWrapper alignItems='center !important'>
                        <Style.imageBox>
                            <Style.image alt='image' src={"/images/unbroken__1.webp"} />
                        </Style.imageBox>
                        <Style.contentBox>
                            <Style.h2 variant='small' title='Want to know what it takes to complete the challenge and earn your reward?' marginBottom='20px' />

                            <Style.pointList>
                                <Style.pointlistItem>Grab your Unbroken Challenge Pack <Link href="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108229" textDecoration='underline' target='_blank'>here</Link> and use it to book into class every day from July 11 – July 18.</Style.pointlistItem>
                                <Style.pointlistItem>Hit the studio every day and make sure you get your Unbroken Card stamped at Front of House every time you check in for class!</Style.pointlistItem>

                                <Style.pointlistItem>If you complete all 8 days, you’ll receive some Optimum Nutrition prizes to celebrate!</Style.pointlistItem>

                                <Style.pointlistItem>For everyone that takes part, we’ll be hosting our Unbroken Closing Party in Windmill Lane on Saturday, July 18th , so that you can celebrate all your hard work over the challenge. You know we like to go all out for these, so... SAVE THE DATE!</Style.pointlistItem>

                            </Style.pointList>
                            <Style.pageButton href='https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108229' target='_blank' marginTop='25px'>GO UNBROKEN</Style.pageButton>
                        </Style.contentBox>
                    </Style.midcontentWrapper>
                </Container>
            </Style.midContent>

            <Style.faqSection>
                <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                    <Style.h2 variant='extralarge' title='FAQS' textAlign='center' />
                    <Style.p title='Check out our FAQ below for all the juicey details:' fontSize='18px' paddingBottom='30px' textAlign='center' />

                    <Style.faqBox allowToggle>
                        <Style.faqItem >
                            <Style.itemButton>
                                <Style.h2 variant='extrasmall' title="What is Unbroken?" />
                                <Style.itemIcon />
                            </Style.itemButton>
                            <Style.itemArea>
                                <Text fontFamily='Poppins' fontSize='16px'>Challenge yourself, move with intention and become a part of something bigger (with a spicy reward at the end!). Unbroken began back in 2020, with the goal of encouraging you to find your limits and exceed them. We invite you to smash 8 studio classes in 8 days. Your Unbroken Challenge pack includes Tread & Shred, Ride, Rumble and HYROX! The perfect way to kickstart your fitness routine and find your new drive. Get sweaty, challenge yourself in different classes and get to know new coaches (really well!)
                                </Text>

                                <Text fontFamily='Poppins' fontSize='18px' fontWeight='bold' marginTop='15px'>How it works:  </Text>
                                <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>Grab your UNBROKEN Class pack - 8 credits for €98 <Link href="https://clients.mindbodyonline.com/classic/ws?studioid=535079&stype=43&prodid=108229" textDecoration='underline' target='_blank'> HERE </Link> and use it to book into one class each day from July 11th – July 18th. This is the perfect chance to try out different classes and coaches, while testing your own limits of discipline and motivation... Commit to yourself and smash your goals! </Text>

                                <Text fontFamily='Poppins' fontSize='16px' fontWeight='500' marginBottom='10px'>See how far you can get in the 8-day challenge! All participants are invited to our exclusive event on Day 8 in our Windmill Lane studio, where we’ll have some fun Optimum Nutrition activations and other surprises in store.</Text>

                                <Text fontFamily='Poppins' fontSize='16px' fontWeight='500' marginBottom='10px'>To participate in the challenge, you must purchase an Unbroken class pack.</Text>
                            </Style.itemArea>
                        </Style.faqItem>

                        <Style.faqItem >
                            <Style.itemButton>
                                <Style.h2 variant='extrasmall' title="Can I use my regular credits to take part?" />
                                <Style.itemIcon />
                            </Style.itemButton>
                            <Style.itemArea>
                                <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>Only classes attended under your 8 unbroken credits will count towards the challenge. All other studio credit packs can be put on hold while you complete the challenge, please contact <Link textDecoration='underline' href='mailto:hello@perpetua.ie' >hello@perpetua.ie</Link> to arrange this. </Text>

                                <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>Save your regular credits for after!</Text>
                            </Style.itemArea>
                        </Style.faqItem>

                        <Style.faqItem >
                            <Style.itemButton>
                                <Style.h2 variant='extrasmall' title="Save your regular credits for after!" />
                                <Style.itemIcon />
                            </Style.itemButton>
                            <Style.itemArea>
                                <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>(Apart from bragging rights)</Text>
                                <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>Those who complete all 8 days, will win some cool products from Optimum Nutrition.</Text>
                                <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px' fontWeight='500'>You’ll also be invited to purchase a Studio Membership at an incredible discount postchallenge... if you want to keep the good vibes going!</Text>
                                <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px' fontWeight='500'>You’ll also receive a ticket to our exclusive event on Day 8 in our Windmill Lane location where you’ll be able to recover, refuel and celebrate the end of the challenge!</Text>
                            </Style.itemArea>
                        </Style.faqItem>

                        <Style.faqItem >
                            <Style.itemButton>
                                <Style.h2 variant='extrasmall' title="What’s the ‘Unbroken’ party?" />
                                <Style.itemIcon />
                            </Style.itemButton>
                            <Style.itemArea>
                                <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px'>We’ll be hosting an exclusive Unbroken party for ALL of our studio guests in our Windmill Lane location. Whether you completed the challenge, took part or supported your studio buddy along the way, you’re invited. Keep an eye on your inbox for your e-invite!</Text>
                            </Style.itemArea>
                        </Style.faqItem>
                    </Style.faqBox>

                </Container>
            </Style.faqSection>

            <Style.CenterContent padding={{ sm: "20px 0 50px !important", md: "30px 0 60px" }}>
                <Container maxW={{ md: 'container.lg', xl: 'container.xl' }}>
                    <Style.CenterContentWrapper>
                        <Style.CenterContentHeader>
                            <Style.h2 variant='medium' title='Terms & Conditions ' />
                            <Text fontFamily='Poppins' fontSize='18px' marginBottom='10px' marginTop='20px' fontWeight='700'>Do you accept the challenge?</Text>
                            <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px' textAlign="left">UNBROKEN Class Packs are valid for use in all studio classes (Tread & Shred, Rhythm Ride, Ride45, Performance Ride, Rumble & HYROX) in both locations from July 11th – July 18th. Unbroken credits cannot be extended or paused. You must use the UNBROKEN Class Credits to participate in the challenge and get your card stamped at reception every day. Any other studio credit packs can be paused while you complete the challenge, please contact <Link href='mailto:hello@perpetua.ie' textDecoration='underline'>hello@perpetua.ie</Link> to request this. </Text>
                            <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px' textAlign="left">Challenge pack valid for use in Ride, Tread & Shred, Rumble & HYROX classes in both Windmill Lane and Lennox Street locations.</Text>
                            <Text fontFamily='Poppins' fontSize='16px' marginBottom='10px' textAlign="left">To receive your finisher prize, you must have completed all 8 days of the challenge AND gotten your card stamped for all 8 classes. Make sure you keep it safe & get it stamped!</Text>
                        </Style.CenterContentHeader>
                    </Style.CenterContentWrapper>
                </Container>
            </Style.CenterContent>
        </>
    )
}

export default UnbrokenFuelledByOptimumNutrition;

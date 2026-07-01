import React from "react";
import * as Style from './LandinBanner.style';
import { Container, Box, Stack, Input, Button, Flex } from '@chakra-ui/react';
import Heading from '../../Heading/Heading';
import Text from "../../SubHeading/SubHeading";




const LandingBanner = (props) => {
    const [email, setEmail] = React.useState('');
    const [emailError, setEmailError] = React.useState('');
    const [successMessage, setSuccessMessage] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const validateEmail = (value) => {
        const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
        return re.test(String(value).toLowerCase());
    };

    const handleSubscribe = async () => {
        setEmailError('');
        setSuccessMessage('');

        if (!email) {
            setEmailError('Please enter your email address');
            return;
        }

        if (!validateEmail(email)) {
            setEmailError('Please enter a valid email address');
            return;
        }

        setLoading(true);

        try {
            const payload = {
                data: {
                    type: "subscription",
                    attributes: {
                        profile: {
                            data: {
                                type: "profile",
                                attributes: {
                                    email: email.trim()
                                }
                            }
                        }
                    },
                    relationships: {
                        list: {
                            data: {
                                type: "list",
                                id: "VkisjA"
                            }
                        }
                    }
                }
            };

            const siteId = 'SK4wNw';
            const res = await fetch(`https://a.klaviyo.com/client/subscriptions/?company_id=${siteId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    revision: '2024-06-15'
                },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setSuccessMessage('Thanks! You have successfully subscribed!');
                setEmail('');
            } else {
                const text = await res.text();
                let json;
                try { json = JSON.parse(text); } catch (error) { json = text; }
                setEmailError(json?.message || `Subscription failed (code ${res.status}).`);
            }
        } catch (error) {
            setEmailError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (

        <Style.Banner backgroundColor={{ sm: 'black' }} backgroundImage={props?.backgroundImage ? props?.backgroundImage : { sm: `url(${process.env.REACT_APP_CDN_URL}images/location-banner.webp)`, md: `url(${process.env.REACT_APP_CDN_URL}images/location-banner.webp)` }} className={props?.className}>
            <Container maxW="container.xl">
                <Style.BannerWrapper>
                    {props.banners.map((item) => {
                        return (
                            <Style.BannerCaption gap={item?.gap ? item?.gap : "15px !important"}>
                                <Heading title={item.heading1} as='small' cfSize={{ sm: 'xs', md: 'xs' }} variant="smallheading" margin="0px 0px 5px" color='#fff' />
                                <Heading title={item.heading2} as='h1' cfSize={{ sm: 'md', md: 'md', lg: 'lg', xl: 'xl' }} variant="extralarge" margin="0px 0px 5px" color='#fff' />
                                {item.heading3 && <Heading title={item.heading3} as='h4' cfSize={{ sm: 'xs', md: 'sm2' }} variant="extrasmall" margin="0px 0px 5px" color='#fff' textAlign={{ sm: 'center' }} />}
                                {item.description && <Text title={item.description} color="#fff" textAlign='center' width={{ md: "60%" }} />}
                                {item?.Link1 && <Style.ButtonGrup>
                                    <Style.BannerButton href={item.Link1}>BOOK NOW</Style.BannerButton>
                                    <Style.BannerButtonbg href={item.Link2} >GET IN TOUCH</Style.BannerButtonbg>
                                </Style.ButtonGrup>}
                                {item?.latest_news &&
                                    <>
                                        <Heading title='Sign up for latest news' variant='smallmid' color='#fff' textAlign='center' margin='10px 0' />                                        
                                        <Flex alignItems='center' gap='10px' flexDirection={{ sm: "column", md: "row" }}>
                                            <Box>
                                                <Stack direction={['column']} spacing='24px' position='relative' >
                                                    <Input placeholder="put your email here" type='email' _placeholder={{ color: '#787878', fontFamily: 'BlenderProBold , sans-serif', fontSize: '16px', textTransform: 'capitalize', padding: '0 !important' }} border='0' height='50px' borderRadius='25px' color='#000' width='320px' backgroundColor='#fff' fontSize='xs' name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                                                </Stack>
                                            </Box>
                                            <Button onClick={handleSubscribe} isLoading={loading} type="button" width='150px' height='50px' backgroundColor='#000' border='2px solid #d12c41' borderRadius='25px' color='#fff' fontSize='16px' textTransform='uppercase' fontFamily='BlenderProBold , sans-serif' _hover={{ bg: 'Red', color: props?.hoverColor }}>submit</Button>
                                        </Flex>
                                        <Box marginTop='10px'>
                                            {emailError && <Text title={emailError} color='#E53E3E' textAlign='center' />}
                                            {successMessage && <Text title={successMessage} color='#2F855A' textAlign='center' />}
                                        </Box>
                                    </>
                                }
                            </Style.BannerCaption>
                        )
                    })}
                </Style.BannerWrapper>
            </Container>
        </Style.Banner>





    )

}

export default LandingBanner

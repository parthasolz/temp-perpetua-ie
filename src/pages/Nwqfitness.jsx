import React from 'react';
import { Box, Container, Link } from '@chakra-ui/react';
import Heading from "../component/Heading/Heading";
import Text from "../component/SubHeading/SubHeading";
import MetaTitle from "./MetaTitle";
import NwqfitnessForm from '../component/Form/NwqfitnessForm';
import { Helmet } from "react-helmet";

const Nwqfitness = () => {
    return (
        <>
            <Helmet>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <MetaTitle title='Cancellation | Nwqfitness | Perpetua Fitness' />
            <Box padding='130px 15px'>
                <Container maxW='container.xl'>
                    <Box >
                        <Box fontFamily='poppins'>
                            <b>We’re sorry to see you go!</b>
                        </Box>
                        <Text title='Please fill in the form below to cancel your membership.' padding='5px 0' />
                        <Text title="Once submitted, we’ll notify the appropriate department to process your cancellation and stop your membership." padding='5px 0' />

                        <Text title={<> If you’d like to keep training with us online, visit <Link href='https://training.perpetua.ie/' textDecoration='underline' isExternal='true' > www.training.perpetua.ie</Link> to access our digital programs. </>} padding='5px 0' />
                        <Text title='We hope to welcome you back soon!' padding='5px 0' />

                    </Box>
                    <Box paddingTop='30px'>
                        <Heading title='Please cancel my contract:-' color='#d12c41' variant='small' padding='10px 0' />
                        <Heading title='Please fill in the below:' variant='smallmid' padding='10px' />
                        <NwqfitnessForm />
                    </Box>
                </Container>
            </Box>
        </>
    )
}

export default Nwqfitness;

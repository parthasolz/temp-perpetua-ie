import React from "react";
import { Box, Container,Link } from '@chakra-ui/react';
import Heading from "../component/Heading/Heading";
import Text from "../component/SubHeading/SubHeading";
import CancellationForm from "../component/Form/CancellationForm";
import MetaTitle from "./MetaTitle";
import { Helmet } from "react-helmet";

function Cancellation(){
    return(
        <>
            <Helmet>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <MetaTitle title='Cancellation | Perpetua Fitness'/>
            <Box padding='130px 15px'>
                <Container maxW='container.xl'>
                    <Box >
                        <Text title='We’re sorry to see you taking a break from Perpetua Fitness.' />
                        {/* <Text title='Please fill in the form below to cancel your contract.' padding='5px 0' /> */}
                        <Text title="To proceed with cancelling your membership, please complete the form below." padding='5px 0' />
                        <Text title='Please note that, in line with your membership agreement, we require 30–60 days’ notice for early cancellation (depending on your current membership type). Any payments due within this notice period will continue to be processed from the date this form is submitted.' padding='5px 0' />
                        <Text title='We truly value your time with us and would really appreciate any feedback you may have - it helps us continue to improve and better serve our members.' padding='5px 0' />
                        <Text title={<> If you’d like to stay active with us in the meantime, you can access our online training programs at <Link href='http://training.perpetua.ie/' textDecoration='underline' isExternal='true' > www.training.perpetua.ie.</Link> </>} padding='5px 0'/>
                        <Text title='We hope to welcome you back again soon.' padding='5px 0' />                       
                    </Box>
                    <Box paddingTop='30px'>
                        <Heading title='Please cancel my contract:-' color='#d12c41' variant='small' padding='10px 0' />
                        <Heading title='Please fill in the below:'  variant='smallmid' padding='10px' />
                        <CancellationForm/>
                    </Box>
                </Container>
            </Box>
        </>
    )
}
export default Cancellation;
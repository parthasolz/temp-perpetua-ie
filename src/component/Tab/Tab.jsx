import React, { useState }  from 'react';
import {
    Box, 
    Container,
    Tabs, TabList, TabPanels, Tab, TabPanel,
    Flex,
} from '@chakra-ui/react';
import Heading from '../Heading/Heading';
import Text from'../SubHeading/SubHeading';
import Accordian from '../Accordion/Accordian';
import './Tab.css'

function TabComponent(props) {

    const [tabIndex, setTabIndex] = useState(0)

    const tabMenu = ["Before Class", "During Class", "After Class"];


  return (
    <Box className='tabSection'>
    <Container className='tabContainer' maxW='container.xl' >
       <Flex flexDirection={{sm:"column", md:"row"}} pl={{sm:"10px", md:"30px"}}
            spacing={4}
            >
            <Box width={{sm:"100%", md:"50%"}}>
                <Heading 
                    lineHeight={"1"} 
                    variant="large" 
                    title="Arequently Asked Auestions" 
                    marginBottom='30px' 
                />
                <Box mb="40px">
                   <Text 
                        title="It is our strong belief that fitness and wellbeing is for everyone and should be inclusive and welcoming, and we are committed to enhancing the"
                    /> 
                </Box>
                
                <Tabs onChange={(index) => setTabIndex(index)} variant='unstyled' pr={{sm:"10px"}}>
                    <TabList className='tabHeader' display='flex' justifyContent={{sm:"space-between", md:"flex-start"}} flexDirection={{sm:"row", md:"column"}} mb={{sm:"30px"}}>

                    {tabMenu.map((item, index) => {
                        return (
                            <Tab key={index} p="0" justifyContent={'flex-start'}>
                                <Heading className={`tlItem ${index === tabIndex ? "tabActive" : ""}`}
                                    as="h2"
                                    variant="extrasmall" 
                                    title={item} >
                                </Heading>
                            </Tab>
                        )})}
                    </TabList>

                </Tabs>

                
            </Box>
            <Box width={{ sm:"100%", md:"50%"}}>
                <Tabs>
        
                    <TabPanels>

                    {tabIndex === 0 ? 
                        <TabPanel>
                            <Accordian />
                        </TabPanel>
                        :
                        tabIndex === 1 ?
                        <TabPanel>
                        <p>two!</p>
                        </TabPanel>
                        :
                        <TabPanel>
                        <p>three!</p>
                        </TabPanel>
                    } 
                    </TabPanels>

                </Tabs>
            </Box>
            
        </Flex>
    </Container>
    </Box>

  )
}
export default  TabComponent;

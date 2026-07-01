import React from 'react';
import { Flex, Box, Heading, Container, Stack, Text, Image, UnorderedList, ListItem, SimpleGrid, GridItem, Link} from '@chakra-ui/react';
import Commoncard from '../component/Application/CommonCard';
import {CheckIcon } from '@chakra-ui/icons';
import MetaTitle from './MetaTitle';

const FrontOfHouseLead = () => {
  return (
       <>
            <MetaTitle title='Font of house Lead | Perpetua Fitness' />
           <Container maxW='container.xl' padding={{sm:'60px 5px 0px 10px',md:'70px 0 30px', xl:'95px 0px 60px'}} >
                <Flex flexDirection={{sm: "column", md: "row"}} >
                    <Box w={{sm:"100%", md: "50%" }} h={{sm:"auto" }} /*position={{sm:"relative" , md: 'sticky'}}*/ top={{sm:"0" , md: '100px'}} paddingLeft={{sm:'20px', md:'30px'}}  paddingBottom={{sm:"30" , md: '10px'}}>
                        <Box marginTop={{lg:'50px'}}>
                            <Heading fontSize='18px' color='black' lineHeight='1'>OPEN POSITION</Heading>
                            <Heading fontSize={{sm:'30px', md:'50px'}} color='black' lineHeight='1'>FRONT OF HOUSE LEAD</Heading>
                        </Box> 
                        <Box marginTop={{lg:'80px'}}>
                            <UnorderedList paddingBottom='30px' m='10px 0px 0px' width={{base:'90%',sm:'90%', md:'70%'}} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='300' >
                                <ListItem  borderBottom="1px solid #DFDFDF" padding='10px 0px' position="relative"   paddingLeft="30px"
                                    _after={{w:'10px', h:'10px',position:'absolute', content:'""',top:'15px', left:'0', background:'Red', borderRadius:'50px'}}>
                                   <Heading fontSize="20px" fontWeight='500'>FULL-TIME / PART-TIME</Heading> 
                                   <Text as='p'> Full-Time </Text>
                                </ListItem>
                                <ListItem  borderBottom="1px solid #DFDFDF" padding='10px 0px' position="relative"   paddingLeft="30px"
                                    _after={{w:'10px', h:'10px',position:'absolute', content:'""',top:'15px', left:'0', background:'Red', borderRadius:'50px'}}>
                                   <Heading fontSize="20px" fontWeight='500'>LOCATION</Heading> 
                                   <Text as='p'>Dublin City</Text>
                                </ListItem>
                                <ListItem  borderBottom="1px solid #DFDFDF" padding='10px 0px' position="relative"   paddingLeft="30px"
                                    _after={{w:'10px', h:'10px',position:'absolute', content:'""',top:'15px', left:'0', background:'Red', borderRadius:'50px'}}>
                                   <Heading fontSize="20px" fontWeight='500'>PERKS</Heading> 
                                   <Text as='p'>Flexible working hours, Company events & social hours and Gym and Studio access.</Text>
                                </ListItem>
                            </UnorderedList>            
                        </Box>
                    </Box>
                    <Box w={{sm:"100%", md:"45%"}} >
                        <Stack>
                            <Image src='/images/fontOfHouseLand2.webp'></Image>
                            <Image src='/images/fontOfHouseLand1.webp'></Image>
                        </Stack>     
                    </Box> 
                </Flex>
            </Container>

            <Text width={{sm:'90%' , md:"90%"}}  borderTop="1px solid #DFDFDF" padding={{md:"0px 0px 20px"}} margin='0 auto' marginTop={{sm:'50px', md:'30px'}} marginBottom={{sm:'20px', md:'0px'}}/> 
            {/* //////// */}
            <Box padding={{sm:'20px 0px 20px', md:'50px 0 10px'}} >
            
                <Container maxW='container.xl'> 
                    <Flex>
                        <SimpleGrid 
                            columns={{sm:'1',md:'2'}} 
                            columnGap={0} 
                            rowGap={2} 
                            width="full" 
                        >
                            <GridItem borderRight={{sm:'0', md:"2px solid #DFDFDF"}} position='relative' >
                                <Text width='25px' marginTop='8px' top='0' right='0' height='1'  position='absolute' marginRight='10px' borderTop={{sm:'0', md:'1px solid black'}}                               >
                                </Text>
                                <Box width='15px' height='15px' borderRadius='50px' boxShadow={{sm:'0', md:'0px 0px 0px 5px rgba(209,44,65,0.3)'}} top='0' right='-9px'  position='absolute' backgroundColor={{sm:'',md:'Red'}}>
                                </Box>   
                                <Box paddingLeft={{sm:'7px', md:'0'}} paddingBottom={{sm:'20px', md:'0'}}>
                                    <Heading 
                                    as="h2" 
                                    textAlign={{sm:'left',md:"right"}}
                                    fontSize={{sm:'30px', md:'36px', lg:'50'}}
                                    lineHeight="1"
                                    width='90%'
                                    padding={{sm:'0px 0px 16px', md:'0px 5px' }}
                                    marginTop={{md:'-15px'}}
                                    >
                                    WHO WE ARE
                                    </Heading> 
                                            
                                    <Text
                                    as="p" 
                                    width='90%'
                                    fontFamily='poppins'
                                    textAlign={{sm:'left', md:"right"}} 
                                    padding={{md:'20px 5px 10px'}}
                                    >Perpetua Fitness is a premier boutique fitness establishment located in the heart of Dublin. We provide a holistic approach to health and wellness through state-of-the-art facilities, expert trainers, and a supportive community. Our mission is to help individuals achieve their fitness goals while fostering a positive and inclusive environment. At Perpetua Fitness, we believe in empowering our members to lead healthier, happier lives.  </Text>
                                </Box>               
                            </GridItem>   
                        </SimpleGrid>
                    </Flex>

                    <Flex>
                        <SimpleGrid 
                            columns={{sm:'1',md:'2'}} 
                            columnGap={0} 
                            rowGap={2} 
                            width="full" 
                        >    
                            <GridItem>                 
                            </GridItem>  
                            <GridItem borderLeft={{sm:'0', md:"2px solid #DFDFDF"}} position='relative'>
                                <Text width='25px' marginTop='8px' top='0' left='0' height='1'  position='absolute' marginLeft='10px' borderTop={{sm:'0' ,md:'1px solid black' }}                              >
                                </Text>
                                <Box width='15px' height='15px' borderRadius='50px' boxShadow={{sm:'0', md:'0px 0px 0px 5px rgba(209,44,65,0.3)'}} top='0' left='-8px'  position='absolute' backgroundColor={{sm:'' ,md:'Red'}}>
                                </Box> 
                                <Box paddingLeft={{sm:'7px', md:'40px'}}>
                                    <Heading 
                                    as="h2" 
                                    fontSize={{sm:'30px', md:'36px', lg:'50px'}}
                                    textAlign={{sm:'left', md:"left"}}
                                    lineHeight="1"
                                    width={{sm:'100%',md:'90%'}}
                                    marginTop={{md:'-20px'}}
                                    paddingBottom={{sm:'15px', md:'25px'}}
                                    paddingLeft={{md:'24px'}}
                                    textTransform='uppercase'
                                    >
                                    Join our Front of House Team! 
                                    </Heading> 
                                    <Text
                                    as="p" 
                                    width='90%'
                                    fontFamily='poppins'
                                    textAlign="left"
                                    paddingLeft={{sm:'0', md:'25px'}} 
                                    paddingBottom={{sm:'10px', md:'20px'}}
                                    >We are seeking a highly motivated and experienced Front of House lead to join our fitness facility. As a Front of House lead, you will be responsible for leading and Front of House Team members and Clean Team members. Work Schedule: This role involves both front-of-house duties and separate administrative hours. It is a full-time, in-person position. 
                                    </Text> 
                                </Box>
                            </GridItem>
                        </SimpleGrid>
                    </Flex>
                    <Flex>
                        <SimpleGrid 
                            columns={{sm:'1',md:'2'}} 
                            columnGap={0} 
                            rowGap={2} 
                            width="full" 
                        >    
                            <GridItem borderRight={{sm:'0', md:"2px solid #DFDFDF"}} position='relative' >
                                <Text width='25px' marginTop='8px' top='0' right='0' height='1'  position='absolute' marginRight='10px' borderTop={{sm:'0', md:'1px solid black'}}                               >
                                </Text>
                                <Box width='15px' borderRadius='50px' boxShadow={{sm:'0' ,md:'0px 0px 0px 5px rgba(209,44,65,0.3)'}} top='0' right='-9px' height='15px'  position='absolute' backgroundColor={{sm:'', md:'Red'}}>
                                </Box> 
                                <Box paddingLeft={{sm:'0px', md:'0'}}>
                                
                                <Heading 
                                as="h2" 
                                textAlign={{sm:'left',md:"right"}}
                                fontSize={{sm:'30px', md:'36px', lg:'50px'}}
                                lineHeight="1"
                                width='90%'
                                marginTop={{sm:'20px', md:'-15px'}}
                                paddingBottom={{sm:'20px', md:'20px'}}
                                paddingLeft={{sm:'10px', md:'0'}}
                                textTransform='uppercase'
                                >
                                FRONT OF HOUSE LEAD RESPONSIBILITIES! 
                                </Heading>
                                    
                                  <UnorderedList textAlign={{ sm: 'left', md: "right" }} paddingRight={{ md: '65px' }} m='0px' width={{ base: '90%', sm: '100%' }} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal'>
                                        <Text fontWeight='600' padding='7px 0 0'>Managing Front of House Team Members</Text>
                                       <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                          Create, manage, and distribute the team roster.  <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='5px' color='#D3D3D3'/> 
                                        </ListItem>
                                        
                                        <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>    
                                           Monitor team performance, ensuring alignment with company standards. <Box> <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='10px' color='#D3D3D3'/></Box> 
                                        </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                          Conduct development meetings with Niamh.  <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='7px' color='#D3D3D3'/>    
                                        </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                           Ensure adherence to current systems, proposing and implementing improvements as necessary.  <Box> <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='10px' color='#D3D3D3'/> </Box> 
                                        </ListItem>
                                      <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                          Troubleshoot issues related to guests, employees, and systems.    <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='5px' color='#D3D3D3'/> 
                                      </ListItem>
                                        <Text fontWeight='600' padding='7px 0 0'>Managing Clean Team Members </Text>
                                       <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                         Create, manage, and distribute the clean team roster.    <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='5px' color='#D3D3D3'/> 
                                      </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                          Monitor clean team performance, ensuring alignment with company standards.  <Box> <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='10px' color='#D3D3D3'/></Box> 
                                        </ListItem>
                                       <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                           Address any issues that arise within the clean team. <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='5px' color='#D3D3D3'/> 
                                      </ListItem>
                                          <Text fontWeight='600' padding='7px 0 0'>Managing Stock Levels and Ordering </Text>
                                        <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                            Complete weekly stock take using Google Sheets.  <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='5px' color='#D3D3D3'/> 
                                      </ListItem>
                                       <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                           Check in with the Clean Team to determine stock needs.  <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='5px' color='#D3D3D3'/> 
                                      </ListItem>
                                       <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                           Order supplies as needed based on stock take.  <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='5px' color='#D3D3D3'/> 
                                      </ListItem>
                                       <Text fontWeight='600' padding='7px 0 0'>Hiring and Training New Staff  </Text>
                                       <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                         Collaborate with other managers to interview and onboard new staff members.   <Box> <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='10px' color='#D3D3D3'/></Box> 
                                        </ListItem>
                                    </UnorderedList> 
                                        
                                </Box>
                            </GridItem> 
                        </SimpleGrid> 
                    </Flex>    

                    <Flex>
                        <SimpleGrid 
                            columns={{sm:'1',md:'2'}} 
                            columnGap={0} 
                            rowGap={2} 
                            width="full" 
                        >    
                            <GridItem>                 
                            </GridItem>  
                            <GridItem 
                            position='relative' _after={{position:'absolute',content:'""',width:{ md:'2px' }, height:'84%', top:'0', left:'0',background:'#DFDFDF'}}
                            >
                                <Text width='25px' marginTop='8px' top='0' left='0' height='1' position='absolute' marginLeft='10px' borderTop={{sm:'0' ,md:'1px solid black' }}                              >
                                </Text>
                                <Box width='15px' height='15px' zIndex='1'  borderRadius='50px' boxShadow={{sm:'0', md:'0px 0px 0px 5px rgba(209,44,65,0.3)'}} top='0' left='-8px'  position='absolute' backgroundColor={{sm:'' ,md:'Red'}}>
                                </Box> 
                                <Box paddingLeft={{sm:'7px', md:'40px'}}>
                                    <Heading 
                                    as="h2" 
                                    fontSize={{sm:'30px', md:'36px', lg:'50px'}}
                                    textAlign={{sm:'left', md:"left"}}
                                    lineHeight="1"
                                    width={{sm:'100%',md:'90%'}}
                                    marginTop={{sm:'20px' ,md:'-20px'}}
                                    paddingBottom={{sm:'15px', md:'25px'}}
                                    paddingLeft={{md:'24px'}}
                                    textTransform='uppercase'
                                    >
                                    DESIRED QUALITIES 
                                    </Heading> 
                                 
                                    <UnorderedList  textAlign="left" paddingLeft={{md:'22px'}} paddingBottom='30px' m='0px' width={{base:'90%',sm:'100%'}} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal' >
                                        <ListItem padding='5px 0px' display='flex'>
                                          <CheckIcon marginRight='10px' color='#D3D3D3' />
                                          <Text>
                                           <span className='leftHeading'>Professionalism and People Skills:</span>
                                             Exceptional skills in welcoming, serving, and interacting with guests.  
                                          </Text> 
                                        </ListItem>
                                        <ListItem padding='5px 0px' display='flex'>
                                          <CheckIcon marginRight='10px' color='#D3D3D3' /> 
                                          <Text>
                                              <span className='leftHeading'>Team Management: </span> Ability to manage and work within a team, resolve conflicts, and handle a range of problems. 
                                          </Text>
                                        </ListItem>
                                        <ListItem padding='5px 0px' display='flex'>
                                          <CheckIcon marginRight='10px' color='#D3D3D3' /> 
                                          <Text>
                                             <span className='leftHeading'>Leadership Skills: </span> Effectively manage and coordinate the front-of-house team and relationships with suppliers. 
                                          </Text>
                                        </ListItem>
                                        <ListItem padding='5px 0px' display='flex'>
                                          <CheckIcon marginRight='10px' color='#D3D3D3' /> 
                                          <Text>
                                              <span className='leftHeading'>Attention to Detail: </span> Ensure the best possible customer experience by monitoring individual performance and maintaining high standards. 
                                          </Text>
                                        </ListItem>
                                        <ListItem padding='5px 0px' display='flex'>
                                          <CheckIcon marginRight='10px' color='#D3D3D3' />
                                          <Text>
                                              <span className='leftHeading'>Decision-Making: </span>
                                              Strong management skills with the ability to make informed decisions. 
                                          </Text>
                                        </ListItem>   
                                    </UnorderedList>
                                </Box>
                            </GridItem>
                        </SimpleGrid>
                    </Flex>
                    <Flex   marginTop={{md:'-90px'}}>
                        <SimpleGrid 
                            columns={{sm:'1',md:'2'}} 
                            columnGap={0} 
                            rowGap={2} 
                            width="full" 
                        >   
                            <GridItem position='relative' _before={{position:'absolute',content:'""',width:{md:'2px'}, height:'100%', top:'0',right:'0',background:'#DFDFDF'}} >
                                <Text width='25px' marginTop='8px' top='0' right='0' height='1'  position='absolute' marginRight='10px' borderTop={{sm:'0', md:'1px solid black'}}                               >
                                </Text>
                                <Box width='15px' borderRadius='50px' boxShadow={{sm:'0' ,md:'0px 0px 0px 5px rgba(209,44,65,0.3)'}} top='0' right='-7px' height='15px'  position='absolute' backgroundColor={{sm:'', md:'Red'}}>
                                </Box> 
                                <Box paddingLeft={{sm:'7px', md:'0'}}>
                                
                                <Heading 
                                as="h2" 
                                textAlign={{sm:'left',md:"right"}}
                                fontSize={{sm:'30px', md:'36px', lg:'50px'}}
                                lineHeight="1"
                                width='90%'
                                marginTop={{md:'-15px'}}
                                paddingBottom={{sm:'10px', md:'20px'}}
                                textTransform='uppercase'
                                >
                               QUALIFICATIONS NEEDED 
                                </Heading>                           
                                    <UnorderedList  textAlign={{sm:'left' ,md:"right"}}  paddingRight={{ md:'65px'}}  m='0px' width={{base:'90%',sm:'100%'}} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal' >
                                      <ListItem padding='5px 0px' flexDirection={{ sm: 'row-reverse', md: 'row' }} display={{ sm: 'flex', md: 'block' }} justifyContent={{ sm: 'flex-end', md: 'flex-start' }}>    
                                            Previous management experience required.  <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='2px' color='#D3D3D3'/>    
                                        </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                            Strong organizational and multitasking abilities.    <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='2px' color='#D3D3D3'/>    
                                        </ListItem>
                                       <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>    
                                           Excellent communication and interpersonal skills.  <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='2px' color='#D3D3D3'/>    
                                        </ListItem>
                                       <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>    
                                          Proficiency with Microsoft Excel and other basic computer applications.  <Box> <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='10px' color='#D3D3D3'/></Box> 
                                        </ListItem>
                                      <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>    
                                            Ability to work flexible hours, including weekends, as needed.  <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='2px' color='#D3D3D3'/>    
                                        </ListItem>
                                        <ListItem padding='5px 0px' flexDirection={{sm:'row-reverse', md:'row'}} display={{sm:'flex', md:'block'}} justifyContent={{sm:'flex-end',md:'flex-start'}}>
                                            Passion for health, fitness, and customer service.  <CheckIcon marginRight={{sm:'10px', md:'0'}} marginLeft='2px' color='#D3D3D3'/>    
                                        </ListItem>
                                    </UnorderedList> 
                                        
                                </Box>
                            </GridItem> 
                        </SimpleGrid> 
                    </Flex>
                    <Flex paddingBottom={{sm:'20px', md:'70px'}}>
                        <SimpleGrid 
                            columns={{sm:'1',md:'2'}} 
                            columnGap={0} 
                            rowGap={2} 
                            width="full" 
                        >    
                            <GridItem>                 
                            </GridItem>  
                            <GridItem 
                            position='relative' _after={{position:'absolute',content:'""',width:{ md:'2px' }, height:'84%', top:'0', left:'0',background:'#DFDFDF'}}
                            >
                                <Text width='25px' marginTop='8px' top='0' left='0' height='1' position='absolute' marginLeft='10px' borderTop={{sm:'0' ,md:'1px solid black' }}                              >
                                </Text>
                                <Box width='15px' height='15px' zIndex='1'  borderRadius='50px' boxShadow={{sm:'0', md:'0px 0px 0px 5px rgba(209,44,65,0.3)'}} top='0' left='-8px'  position='absolute' backgroundColor={{sm:'' ,md:'Red'}}>
                                </Box> 
                                <Box paddingLeft={{sm:'7px', md:'40px'}}>
                                    <Heading 
                                    as="h2" 
                                    fontSize={{sm:'30px', md:'36px', lg:'50px'}}
                                    textAlign={{sm:'left', md:"left"}}
                                    lineHeight="1"
                                    width={{sm:'100%',md:'90%'}}
                                    marginTop={{sm:'20px' ,md:'-20px'}}
                                    paddingBottom={{sm:'15px', md:'25px'}}
                                    paddingLeft={{md:'24px'}}
                                    textTransform='uppercase'
                                    >
                                    BENEFITS 
                                    </Heading> 
                                 
                                    <UnorderedList  textAlign="left" paddingLeft={{md:'22px'}} paddingBottom='30px' m='0px' width={{base:'90%',sm:'100%'}} listStyleType='none' color='black' fontFamily='Poppins' fontWeight='normal' >
                                        <ListItem padding='5px 0px' display='flex'>
                                          <CheckIcon marginRight='10px' color='#D3D3D3' />
                                          Company events & social hours  
                                        </ListItem>
                                        <ListItem padding='5px 0px' display='flex'>
                                          <CheckIcon marginRight='10px' color='#D3D3D3' /> 
                                          Gym and Studio access 
                                        </ListItem> 
                                    </UnorderedList>
                                </Box>
                            </GridItem>
                        </SimpleGrid>
                    </Flex>
                </Container>
            </Box>
            {/*  ////////// */}
            <Commoncard
            backgroundColor='rgb(238, 238, 238)'
            width={{sm:'90%', md:'60%'}}
            fontSizeHeading={{sm:'30px',md:'50px'}}
            fontSize='20px'
            color='#585858'
            padding='20px 0px'
            textAlign='center'
            title='JOIN TEAM Perpetua'
            subHeading=""
            subtitle={<Box>Send your CV to   <Link href='mailto:niamh@perpetua.ie' textDecoration='underline' > niamh@perpetua.ie</Link></Box>}
            buttontitle='Application'
            buttonLink = 'careers'
            isButton={false} 
            /> 
        </>
  )
}

export default FrontOfHouseLead;
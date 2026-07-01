import React from "react";
import * as Style from "./TeamFilter.style";
import Heading from "../Heading/Heading";
import LinkButton from "../Button/LinkButton";
import { Link, Box, Accordion, AccordionItem, AccordionButton, Flex, AccordionPanel } from "@chakra-ui/react";
import { MinusIcon, AddIcon } from '@chakra-ui/icons';
import Text from "../SubHeading/SubHeading";
import { NavLink } from "react-router-dom";
import Button from '../Button/CustomeButton'

function slugifyTeamType(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s/-]+/g, '')
    .replace(/[\s/]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const TabItem = ({ items, display, TabName }) => {

  var getTabName = TabName ? TabName : "all";
  var teamCategory = `/team-` + slugifyTeamType(getTabName);
  return (
    <Style.TeamWrapper display={display ? display : "grid"} items={items.length}>
      {items.map((elem) => {
        const { id, image, name, slug, about, designation } = elem;
        const [firstName, ...rest] = name.trim().split(" ");

        return (
          <Box key={id}>
            <Box> 
              <Link href={teamCategory + '/' + slug}>
                <Style.TeamCardWrapper >
                  <Style.TeamCard
                    items={items.length}
                    width={display === "flex" ? "300px" : "100%"}
                    backgroundImage={
                      image !== "null"
                        ? image
                        : `url('${process.env.REACT_APP_CDN_URL}images/team-listing-defult.webp')`
                    }
                  >                    
                  </Style.TeamCard>                  
                </Style.TeamCardWrapper>
              </Link>
              <Heading title={firstName} variant='medium' padding='20px 0 0' />
              <Box minH='63px'>
                <Text title={designation}  padding='0 0 15px' />
              </Box>
            </Box>
            <Box>
              <Accordion allowToggle >
                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <AccordionButton padding='15px 0' onFocus={(e) => e.target.blur()}>
                        <Box className='accHeading' flex='1' textAlign='left' paddingRight="10px">
                          <Heading title={"Meet "+ firstName} variant='smallheading' />
                        </Box>
                        <Flex>
                          {isExpanded ? (
                            <MinusIcon fontSize={{ sm: "10px", md: "12px" }} />
                          ) : (
                            <AddIcon fontSize={{ sm: "10px", md: "12px" }} />
                          )}
                        </Flex>
                      </AccordionButton>

                      <AccordionPanel pb={4} p='0'>
                        <Box className='htmlContent teamdetails_content' dangerouslySetInnerHTML={{ __html: about }} />
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              </Accordion>
              <Box>
                <Link href={teamCategory + '/' + slug}>
                  <Button title='view' color="#000" margin='15px 0 30px' className='teamListingBtn' />
                </Link>
              </Box>
            </Box>
          </Box>
        );
      })}
    </Style.TeamWrapper>
  );
};

export default TabItem;

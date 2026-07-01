import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ListItem,
  UnorderedList,
  Box,
  IconButton,
  HStack,
  Image,
  Link,
  SimpleGrid,
  GridItem,
  Flex,
} from "@chakra-ui/react";
import Text from "../SubHeading/SubHeading";
import Heading from '../Heading/Heading';
import { ChevronDownIcon, ChevronUpIcon } from "@chakra-ui/icons";

function MenuList(props) { 

  const menuLists = [
    {
      title: "WORKOUTS",
      link: "/fitness-classes-dublin",
      targetBlank: false,
      submenu: [
        {
          title: "Tread & Shred",
          link: "/tread-and-shred",
          subTitle: "Group fitness experience ",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/gym.png`,
        },
        {
          title: "Rhythm Ride",
          link: "/spin-class-dublin",
          subTitle: "Spin Class Dublin",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/health.png`,
        },
        {
          title: "Ride 45",
          link: "/spin-studio-dublin",
          subTitle: "Spin Class Dublin",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/health.png`,
        },
        {
          title: "RUMBLE BOXING",
          link: "/boxing-class-dublin",
          subTitle: "Boxing Class Dublin",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/boxing.png`,
        },
        {
          title: "CROSSFIT Dublin",
          link: "/crossfit-dublin",
          subTitle: "Ireland's First CrossFit Affiliate",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/weight-lifting.png`,
        },
        {
          title: "HYROX",
          link: "/hyrox-dublin",
          subTitle: "Ireland's First Hyrox Affiliate ",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/running-man.png`,
        },
        {
          title: "JUSTGYM",
          link: "/luxury-gym-dublin-city-centre",
          subTitle: "Premium fitness facility",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/weights.png`,
        },
        {
          title: "ONLINE PROGRAMMING",
          link: "/online-gym-programming",
          subTitle: "Start online training",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/weight.png`,
        },
        {
          title: "PRE/POST NATAL",
          link: "/pregnancy-exercise-dublin",
          subTitle: "Train with qualified coaches",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/pregnant.png`,
        },
        {
          title: "Lagree - Get Updates",
          link: "https://performe.perpetua.ie/",
          subTitle: "Train with qualified coaches",
          targetBlank: true,
        },
      ],
    },
    {
      title: "STUDIOS",
      link: "/windmill-lane",
      targetBlank: false,
      submenu: [
        {
          title: "Windmill Lane",
          link: "/windmill-lane",
          subTitle: "D02 kX66",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/gps.png`,
        },
        {
          title: "Lennox Street",
          link: "/lennox-street",
          subTitle: "D02 FK02",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/gps.png`,
        },
        {
          title: "Wilton Park - Coming August 26",
          link: "/wilton-park",
          subTitle: "",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/gps.png`,
        },
      ],
    },
    {
      title: "ONE TO ONE",
      link: "/personal-training-dublin",
      targetBlank: false,
      submenu: [
        {
          title: "PERSONAL TRAINING",
          link: "/personal-training-dublin",
          subTitle: "Guaranteed Results",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/lifting.png`,
        },
        {
          title: "Small Group PT",
          link: "/small-group-personal-training-dublin",
          subTitle: "Small Group PT",
          targetBlank: false,
          image: ``,
        },
        {
          title: "NUTRITION COACHING",
          link: "/nutrition-coaching-dublin",
          subTitle: "Learn the fundamentals",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/nutrition.png`,
        },
        {
          title: "INBODY ANALYSIS",
          link: "/inbody-scan-dublin",
          subTitle: "Precise Health Scan",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/body-scan.png`,
        },
      ],
    },
    {
      title: "Explore",
      link: "",
      targetBlank: false,
      submenu: [
        {
          title: "corporate Wellness",
          link: "https://corporate.perpetua.ie/",
          subTitle: "corporate-wellness",
          targetBlank: true,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/corporate1.png`,
        },
        {
          title: "Brand Activations & Private Hire",
          link: "/private-gym-hire-dublin",
          subTitle: "Brand Activations & Private Hire",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/privateHire1.png`,
        },
        {
          title: "Gym Management Services",
          link: "/corporate-gym-management",
          subTitle: "Gym Management Services",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/residentialService1.png`,
        },
      ]
    },
    {
      title: "FIRST TIMERS",
      link: "/first-timers",
      targetBlank: false,
      submenu: [
        {
          title: "Tread & Shred",
          link: "/tread-and-shred-first-timers",
          subTitle: "Our signature group fitness experience",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/gym.png`,
        },
        {
          title: "Rumble Boxing",
          link: "/rumble-first-timers",
          subTitle: "Rumble Boxing",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/boxing.png`,
        },
        {
          title: "Rhythm Ride",
          link: "/ride-first-timers",
          subTitle: "More than a spin class. An experience",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/health.png`,
        },
        {
          title: "Ride 45",
          link: "/ride45-first-timers",
          subTitle: "Dublin best spin class",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/health.png`,
        },
        {
          title: "Hyrox",
          link: "/hyrox-first-timers",
          subTitle: "Classes preparing you for a HYROX event",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/running-man.png`,
        },
        {
          title: "Crossfit beginners",
          link: "/crossfit-dublin/beginners",
          subTitle: "CrossFit Academy Course",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/weight-lifting.png`,
        },
        {
          title: "CrossFit Drop In",
          link: "/crossfit-dublin/drop-in",
          subTitle: "Drop-In + Visitors",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/weight-lifting.png`,
        },
        // {
        //   title: "Boxing Academy",
        //   link: "/boxing-academy",
        //   subTitle: "Looking to refine your boxing skills",
        //   targetBlank: false,
        //   image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/boxing.png`,
        // },
      ]
    },
    {
      title: "COMMUNITY",
      link: "/blog",
      targetBlank: false,
      submenu: [
        {
          title: "BLOG",
          link: "/blog",
          subTitle: "Read our latest news",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/blogger.png`,
        },
        {
          title: "PODCAST",
          link: "/podcast",
          subTitle: "Stay up to date",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/podcast.png`,
        },
        {
          title: "TEAM",
          link: "/team",
          subTitle: "Meet our coaches",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/group-chat.png`,
        },
        {
          title: "OUR STORY",
          link: "/story",
          subTitle: "Our values and culture",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/hiring.png`,
        },

        {
          title: "Movement Library",
          link: "https://www.youtube.com/@perpetuafitness",
          subTitle: "Watch our latest content",
          targetBlank: true,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/stretching-exercises.png`,
        },
        {
          title: "Testimonials",
          link: "/perpetua-testimonials",
          subTitle: "What Our Members Say",
          targetBlank: false,
          image: `${process.env.REACT_APP_CDN_URL}images/megaMenuIcons/satisfaction.png`,
        },
      ],
    },
  ];

  const [menuId, setMenuId] = useState(null);

  const handelSubmenu = (str) => () => {
    if (menuId == str) {
      setMenuId(null);
    } else {
      setMenuId(str);
    }
  };

  const menuClos = ["col1", "col2", "col3", "col4"];

  return (
    <>
      <Flex className="menu-body" flexDirection={{ sm: "column", md: "row" }} padding={{ sm: "10px 0", lg: "0px 30px 30px", xl: "0px 33px 30px" }} >
        <UnorderedList
          p="0"
          m="0"
          display='grid'
          gridTemplateColumns={{ sm: "repeat(2, 1fr)", md: "repeat(2, 1fr)", xl: "repeat(4, 1fr)" }}
          width={{ sm: "100%", md: '70%', xl: "65%" }}
          gap={{md:'20px'}}
        >
          {menuClos.map((menuClos) => (
            <Box>
              {menuLists.map((item, index) => {
                if (
                  (menuClos === 'col1' && (index === 0)) ||
                  (menuClos === 'col2' && (index === 1 || index === 2 || index === 3)) ||
                  (menuClos === 'col3' && (index === 4)) ||
                  (menuClos === 'col4' && (index === 5))
                ) {

                  return (
                    <ListItem
                      key={index}
                      listStyleType="none"
                      fontSize={{ base: "18px", md: "18px", lg: "16px", xl: "18px" }}
                      display={{ md: "block", lg: "block" }}
                      marginBottom={{ sm: "15px", md: "0" }}
                      alignItems={{ lg: "center" }}
                      paddingTop='30px'
                      textTransform='uppercase'
                    >
                      <Box className="menuDdBtn">
                        {item.targetBlank == true ? (
                          <Link
                            target={item.targetBlank ? "_blank" : ""}
                            className="nav-link"
                            onClick={props.closeDrawer}
                            href={item.link}
                            color='#D12C41'
                          >
                            {item.title}
                          </Link>
                        ) : item.link == "" ? (
                          <Link
                            className="nav-link"
                            onClick={props.closeDrawer}
                            to={item.link}
                            color='#D12C41'
                          >
                            {item.title}
                          </Link>
                        ) : (
                          <NavLink
                            target={item.targetBlank ? "_blank" : ""}
                            className="nav-link"
                            onClick={props.closeDrawer}
                            to={item.link}
                            style={{ color: '#D12C41' }}
                          >
                            {item.title}
                          </NavLink>
                        )}
                        {/* {item.submenu && (
                          <IconButton
                            onClick={handelSubmenu(index)}
                            className="ddIBtn"
                            aria-label="Search database"
                            icon={index === menuId ? <ChevronUpIcon /> : <ChevronDownIcon />}
                          />
                        )} */}
                      </Box>
                      {item?.submenu && (
                        <Box
                          display='flex'
                          flexDirection='column'
                          gap={{ sm: "3px", lg: '10px' }}
                          paddingTop={{ lg: '20px' }}
                          className='menuDropdown'
                          // className={
                          //   index == menuId ? "menuDropdown open" : "menuDropdown "
                          // }
                        >
                          {item?.submenu.map((subitem, subindex) => {
                            return subitem.targetBlank == true ? (
                              <Link
                                target={subitem.targetBlank ? "_blank" : ""}
                                key={"sb" + subindex}
                                className="nav-link"
                                onClick={props.closeDrawer}
                                href={subitem.link}
                              >
                                <HStack alignItems="flex-start">
                                  {/* <Image
                                    src={
                                      subitem?.image
                                        ? subitem?.image
                                        : "./images/megaMenuIcons/pti.png"
                                    }
                                    width="18px"
                                    paddingTop="9px"
                                  /> */}
                                  <Box color={props.isSticky && '#fff'} textTransform='uppercase'>
                                    {subitem.title}
                                    {/* <Text
                                      title={subitem.subTitle}
                                      fontSize="12px"
                                      textTransform="capitalize"
                                      color="#ccc"
                                    /> */}
                                  </Box>
                                </HStack>
                              </Link>
                            ) : (
                              <NavLink
                                target={subitem.targetBlank ? "_blank" : ""}
                                key={"sb" + subindex}
                                className="nav-link"
                                onClick={props.closeDrawer}
                                to={subitem.link}
                              >
                                <HStack alignItems="flex-start">
                                  {/* <Image
                                    src={
                                      subitem?.image
                                        ? subitem?.image
                                        : "./images/megaMenuIcons/pti.png"
                                    }
                                    width="18px"
                                    paddingTop="9px"
                                  /> */}
                                  <Box color={props.isSticky && '#fff'} textTransform='uppercase'>
                                    {subitem.title}
                                    {/* <Text
                                      title={subitem.subTitle}
                                      fontSize="12px"
                                      textTransform="capitalize"
                                      color="#ccc"
                                    /> */}
                                  </Box>
                                </HStack>
                              </NavLink>
                            );
                          })}
                        </Box>
                      )}
                    </ListItem>
                  );
                }
              })}
            </Box>
          ))}
        </UnorderedList>
        <Box width={{ xl: "9%" }}></Box>
        <Box width={{ sm: "100%", md: '30%', xl: "26%" }} paddingTop={{ sm: "40px", md: "0", lg: "30px" }}>
          <Heading title='Get our best intro offer 3 FOR €33' variant='small' lineHeight='1' padding='0 0 30px' color="#fff" />
          <Image src={process.env.REACT_APP_CDN_URL + 'images/menu-banner-3.webp'} alt='menu price' className='' />
          <Text title='try 3 classes for €33' textTransform='upperCase' padding='10px 0 0' color="#fff" />
          <Link href='https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=104433' isExternal='true'>
            <Flex gap='5px'>
              <Text title='get the intro pack' textTransform='upperCase' color="Red" fontSize='14px' />
              <i class="bi bi-arrow-right" style={{ color: '#D12C41' }}></i>
            </Flex>
          </Link>
        </Box>
      </Flex>
    </>
  );
}
export default MenuList;
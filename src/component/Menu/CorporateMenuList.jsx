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

const CorporateMenuList = (props) => {

    const menuLists = [
        {
            submenu: [
                {
                    title: "Private team bonding",
                    link: "/corporate-fitness-classes",
                    targetBlank: false,
                },
                {
                    title: "Employee studio credits",
                    link: "/corporate-gym-memberships",
                    targetBlank: false,
                },
                {
                    title: "Perpetua Training",
                    link: "/corporate-wellness-app",
                    targetBlank: false,
                },
            ],
        },
        {
            submenu: [
                {
                    title: "Wellness Events",
                    link: "/corporate-wellness-events",
                    targetBlank: false,
                },
                {
                    title: "Residential Services",
                    link: "/corporate-gym-management",
                    targetBlank: false,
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

    const menuClos = ["col1", "col2"];

    return (
        <>
            <Flex className="menu-body" flexDirection={{ sm: "column", md: "row" }} padding={{ sm: "40px 0 10px", lg: "0px 30px 30px", xl: "0px 33px 30px" }} >
                <UnorderedList
                    p="0"
                    m="0"
                    display='grid'
                    gridTemplateColumns={{ sm: "repeat(2, 1fr)", md: "repeat(2, 1fr)", xl: "repeat(3, 1fr)" }}
                    width={{ sm: "100%", md: '70%', xl: "65%" }}
                    gap={{ md: '20px' }}
                >
                    {menuClos.map((menuClos) => (
                        <Box>
                            {menuLists.map((item, index) => {
                                if (
                                    (menuClos === 'col1' && (index === 0)) ||
                                    (menuClos === 'col2' && (index === 1 || index === 2 || index === 3))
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
                                            {/* <Box className="menuDdBtn">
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

                                            </Box> */}
                                            {item?.submenu && (
                                                <Box
                                                    display='flex'
                                                    flexDirection='column'
                                                    gap={{ sm: "3px", lg: '10px' }}
                                                    className='menuDropdown'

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

                                                                    <Box color={props.isSticky && '#fff'} textTransform='uppercase'>
                                                                        {subitem.title}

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

                                                                    <Box color={props.isSticky && '#fff'} textTransform='uppercase'>
                                                                        {subitem.title}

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
                
                <Box width={{ sm: "100%", md: '30%', xl: "26%" }} paddingTop={{ sm: "40px", md: "0", lg: "30px" }}>
                    {/* <Heading title='Get our best intro offer 3 FOR €33' variant='small' lineHeight='1' padding='0 0 30px' color="#fff" /> */}
                    <Image src={process.env.REACT_APP_CDN_URL + 'images/menu-banner-3.webp'} alt='menu price' className='' />
                    {/* <Text title='try 3 classes for €33' textTransform='upperCase' padding='10px 0 0' color="#fff" /> */}
                    {/* <Link href='https://cart.mindbodyonline.com/sites/76074/cart/add_service?mbo_item_id=104433' isExternal='true'>
                        <Flex gap='5px'>
                            <Text title='get the intro pack' textTransform='upperCase' color="Red" fontSize='14px' />
                            <i class="bi bi-arrow-right" style={{ color: '#D12C41' }}></i>
                        </Flex>
                    </Link> */}
                </Box>
            </Flex>
        </>
    )
}

export default CorporateMenuList;
